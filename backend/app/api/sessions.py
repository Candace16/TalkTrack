from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session as DBSession
import uuid
import secrets
from typing import List

from ..api import deps
from ..models.models import User, Session, Speaker, SessionStatusEnum
from ..schemas.session import SessionCreate, SessionResponse, SessionUpdate, SpeakerUpdate, SpeakerResponse

router = APIRouter()

@router.get("/", response_model=List[SessionResponse])
def get_sessions(db: DBSession = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    sessions = db.query(Session).filter(Session.user_id == current_user.id).all()
    return sessions

@router.post("/", response_model=SessionResponse)
def create_session(session_in: SessionCreate, db: DBSession = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    db_session = Session(
        user_id=current_user.id,
        title=session_in.title,
        meeting_type=session_in.meeting_type,
        speaker_count=session_in.speaker_count,
        language=session_in.language,
        status=SessionStatusEnum.recording,
        share_token=secrets.token_urlsafe(32)
    )
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    
    # Initialize speakers
    for i in range(session_in.speaker_count):
        speaker = Speaker(
            session_id=db_session.id,
            speaker_index=i,
            display_name=f"Speaker {i+1}"
        )
        db.add(speaker)
    db.commit()
    
    return db_session

@router.get("/{session_id}", response_model=SessionResponse)
def get_session(session_id: uuid.UUID, db: DBSession = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    session = db.query(Session).filter(Session.id == session_id, Session.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return session

@router.patch("/{session_id}/speakers/{speaker_id}", response_model=SpeakerResponse)
def update_speaker(session_id: uuid.UUID, speaker_id: uuid.UUID, speaker_in: SpeakerUpdate, db: DBSession = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    # Verify session belongs to user
    session = db.query(Session).filter(Session.id == session_id, Session.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
        
    speaker = db.query(Speaker).filter(Speaker.id == speaker_id, Speaker.session_id == session_id).first()
    if not speaker:
        raise HTTPException(status_code=404, detail="Speaker not found")
        
    speaker.display_name = speaker_in.display_name
    db.commit()
    db.refresh(speaker)
    return speaker
