from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session as DBSession
from pydantic import BaseModel
from typing import List, Optional

from ..api import deps
from ..models.models import Session

router = APIRouter()

class PublicSessionResponse(BaseModel):
    title: str
    duration_seconds: int
    speaker_count: int
    summary_json: Optional[dict] = None
    action_items_json: Optional[list] = None
    # Explicitly omitting PII, audio_url, and full user data

    class Config:
        from_attributes = True

@router.get("/sessions/{share_token}", response_model=PublicSessionResponse)
def get_shared_session(share_token: str, db: DBSession = Depends(deps.get_db)):
    session = db.query(Session).filter(Session.share_token == share_token).first()
    if not session:
        raise HTTPException(status_code=404, detail="Shared session not found or invalid token")
    
    # Return a sanitized view of the session
    return session
