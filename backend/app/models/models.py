import enum
import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Integer, Float, Boolean, ForeignKey, DateTime, Enum, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from .database import Base

class RoleEnum(str, enum.Enum):
    host = "host"
    participant = "participant"
    admin = "admin"

class SubscriptionTierEnum(str, enum.Enum):
    free = "free"
    pro = "pro"
    enterprise = "enterprise"

class SessionStatusEnum(str, enum.Enum):
    recording = "recording"
    processing = "processing"
    done = "done"
    failed = "failed"

class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    organization = Column(String, nullable=True)
    role = Column(Enum(RoleEnum), default=RoleEnum.host)
    avatar_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    last_login = Column(DateTime, nullable=True)
    preferred_language = Column(String, default="en")
    notification_preferences = Column(JSON, default=dict)
    subscription_tier = Column(Enum(SubscriptionTierEnum), default=SubscriptionTierEnum.free)

    sessions = relationship("Session", back_populates="user")
    refresh_tokens = relationship("RefreshToken", back_populates="user")

class RefreshToken(Base):
    __tablename__ = "refresh_tokens"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    token_hash = Column(String, unique=True, index=True)
    expires_at = Column(DateTime)
    is_valid = Column(Boolean, default=True)

    user = relationship("User", back_populates="refresh_tokens")

class Session(Base):
    __tablename__ = "sessions"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    title = Column(String, nullable=False)
    meeting_type = Column(String)
    status = Column(Enum(SessionStatusEnum), default=SessionStatusEnum.recording)
    duration_seconds = Column(Integer, default=0)
    speaker_count = Column(Integer, default=1)
    language = Column(String, default="en")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    audio_url = Column(String, nullable=True)
    summary_json = Column(JSON, nullable=True)
    action_items_json = Column(JSON, nullable=True)
    share_token = Column(String, unique=True, index=True, nullable=True)

    user = relationship("User", back_populates="sessions")
    speakers = relationship("Speaker", back_populates="session", cascade="all, delete-orphan")
    transcripts = relationship("Transcript", back_populates="session", cascade="all, delete-orphan")

class Speaker(Base):
    __tablename__ = "speakers"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id = Column(UUID(as_uuid=True), ForeignKey("sessions.id"))
    speaker_index = Column(Integer)  # 0-based
    display_name = Column(String)    # user-editable
    talk_time_seconds = Column(Float, default=0.0)
    word_count = Column(Integer, default=0)
    sentiment_score = Column(Float, nullable=True)

    session = relationship("Session", back_populates="speakers")
    transcripts = relationship("Transcript", back_populates="speaker")

class Transcript(Base):
    __tablename__ = "transcripts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id = Column(UUID(as_uuid=True), ForeignKey("sessions.id"))
    speaker_id = Column(UUID(as_uuid=True), ForeignKey("speakers.id"))
    text = Column(String, nullable=False)
    start_ms = Column(Integer)
    end_ms = Column(Integer)
    confidence = Column(Float)
    word_timestamps_json = Column(JSON, nullable=True)

    session = relationship("Session", back_populates="transcripts")
    speaker = relationship("Speaker", back_populates="transcripts")
