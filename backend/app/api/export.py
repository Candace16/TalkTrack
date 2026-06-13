from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session as DBSession
import uuid

from ..api import deps
from ..models.models import Session, Transcript, ActionItem, User
from ..services.export_service import generate_session_pdf

router = APIRouter()

@router.get("/{session_id}/export")
def export_session_pdf(session_id: uuid.UUID, format: str = "pdf", db: DBSession = Depends(deps.get_db), current_user: User = Depends(deps.get_current_user)):
    session = db.query(Session).filter(Session.id == session_id, Session.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
        
    transcripts = db.query(Transcript).filter(Transcript.session_id == session_id).order_by(Transcript.start_ms).all()
    # In a full implementation we would join with Speakers to get names.
    transcript_dicts = [
        {"speaker_index": t.speaker.speaker_index if t.speaker else 0, 
         "speaker_name": t.speaker.display_name if t.speaker else "Unknown", 
         "text": t.text} 
        for t in transcripts
    ]
    
    action_items = [] # Fetch from DB in a full implementation
    
    session_data = {
        "title": session.title,
        "created_at": session.created_at,
        "duration_seconds": session.duration_seconds,
        "summary_json": session.summary_json,
        "share_token": session.share_token
    }
    
    if format.lower() == "pdf":
        pdf_bytes = generate_session_pdf(session_data, transcript_dicts, action_items)
        return Response(content=pdf_bytes, media_type="application/pdf", headers={
            "Content-Disposition": f"attachment; filename=TalkTrack_{session.id}.pdf"
        })
    else:
        raise HTTPException(status_code=400, detail="Only PDF export is implemented for now")
