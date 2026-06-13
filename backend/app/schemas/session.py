from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import uuid
from datetime import datetime

class SessionBase(BaseModel):
    title: str
    meeting_type: Optional[str] = None
    speaker_count: int = 1
    language: str = "en"

class SessionCreate(SessionBase):
    pass

class SessionUpdate(BaseModel):
    title: Optional[str] = None

class SpeakerUpdate(BaseModel):
    display_name: str

class SessionResponse(SessionBase):
    id: uuid.UUID
    user_id: uuid.UUID
    status: str
    duration_seconds: int
    created_at: datetime
    audio_url: Optional[str] = None
    share_token: Optional[str] = None

    class Config:
        from_attributes = True

class SpeakerResponse(BaseModel):
    id: uuid.UUID
    session_id: uuid.UUID
    speaker_index: int
    display_name: str
    talk_time_seconds: float
    word_count: int
    sentiment_score: Optional[float] = None

    class Config:
        from_attributes = True
