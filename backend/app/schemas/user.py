from pydantic import BaseModel, EmailStr
from typing import Optional
import uuid

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    organization: Optional[str] = None
    role: str = "host"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: uuid.UUID
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True
