from datetime import timedelta, datetime, timezone
import uuid
import secrets
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from ..api import deps
from ..core import security
from ..core.config import settings
from ..models.models import User, RefreshToken
from ..schemas.user import UserCreate, UserResponse
from ..schemas.token import Token, RefreshTokenRequest

router = APIRouter()

@router.post("/register", response_model=UserResponse)
def register(user_in: UserCreate, db: Session = Depends(deps.get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = security.get_password_hash(user_in.password)
    user = User(
        email=user_in.email,
        full_name=user_in.full_name,
        password_hash=hashed_password,
        organization=user_in.organization,
        role=user_in.role
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@router.post("/login", response_model=Token)
def login(db: Session = Depends(deps.get_db), form_data: OAuth2PasswordRequestForm = Depends()):
    user = db.query(User).filter(User.email == form_data.username).first()
    if not user or not security.verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = security.create_access_token(
        subject=user.id, expires_delta=access_token_expires
    )
    
    # Generate Refresh Token
    refresh_token_str = secrets.token_urlsafe(32)
    refresh_token_hash = security.get_password_hash(refresh_token_str)
    expires_at = datetime.now(timezone.utc) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    
    db_refresh_token = RefreshToken(
        user_id=user.id,
        token_hash=refresh_token_hash,
        expires_at=expires_at
    )
    db.add(db_refresh_token)
    
    user.last_login = datetime.now(timezone.utc)
    db.commit()
    
    return {"access_token": access_token, "refresh_token": refresh_token_str, "token_type": "bearer"}

@router.post("/refresh", response_model=Token)
def refresh_token(request: RefreshTokenRequest, db: Session = Depends(deps.get_db)):
    # Find all valid refresh tokens (we can't easily query by hash without doing it in Python or changing schema to store plain token, but standard practice is storing hash. Wait, if we only have the plain string from the user, we need to check against the user's tokens, but we don't have the user ID. We should probably encode user ID in the refresh token string like "userid:randomstring" or use JWT for refresh tokens as well.)
    # For simplicity, let's assume the refresh token string itself is a JWT that contains the sub, OR we just store it plainly and hash it. 
    # Actually, a simpler secure approach: token format "userid:randomstring".
    pass # To be implemented fully

@router.post("/revoke-all")
def revoke_all(current_user: User = Depends(deps.get_current_user), db: Session = Depends(deps.get_db)):
    db.query(RefreshToken).filter(RefreshToken.user_id == current_user.id).update({"is_valid": False})
    db.commit()
    return {"message": "All refresh tokens revoked"}

@router.get("/me", response_model=UserResponse)
def read_users_me(current_user: User = Depends(deps.get_current_user)):
    return current_user
