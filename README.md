# TalkTrack
### Real-Time Meeting Intelligence with Speaker Diarization

**Project Type:** Cross-Platform Native Application (Mobile + Desktop)  
**Tech Stack:** Python, FastAPI, WebSockets, OpenAI Whisper, PyAnnote, LangChain, React Native, Electron

---

## 📋 Table of Contents
1. [Problem Statement](#1-problem-statement)
2. [Proposed Solution](#2-proposed-solution)
3. [System Architecture](#3-system-architecture)
4. [Data Flow Diagram](#4-data-flow-diagram)
5. [Database Design](#5-database-design)
6. [Feature Specification](#6-feature-specification)
7. [Application Screens](#7-application-screens)
8. [API Endpoint Reference](#8-api-endpoint-reference)
9. [Security Design](#9-security-design)
10. [Repository Structure](#10-repository-structure)
11. [Testing Plan](#11-testing-plan)
12. [Future Scope](#12-future-scope)
13. [How to Run Locally](#%E2%9A%99%EF%B8%8F-how-to-run-locally)

---

## 1. Problem Statement

### The Core Problem
Every day, professionals, students, researchers, and teams sit through hours of meetings. The core problem is not that meetings happen -- it is what happens *after* them.

> **Key Statistics:**
> - Professionals attend an average of **62 meetings per month** and consider **31 of them unproductive**
> - Over **37 billion USD** is lost annually in the USA alone due to unproductive meetings
> - **73% of people** admit to doing other work during meetings
> - Only **15% of meetings** result in documented, actionable follow-ups

The specific pain points that TalkTrack is designed to solve are:
1. **No clear record of who said what.** In a 10-person meeting, tracking which person made which decision, raised which concern, or accepted which task is nearly impossible manually. Notes become vague and attribution is lost.
2. **Action items fall through the cracks.** Commitments made verbally in meetings are forgotten within 24 hours. Without a structured extraction system, follow-through is left entirely to human memory.
3. **Manual note-taking is cognitively expensive.** A person assigned to take notes cannot simultaneously participate, listen deeply, or contribute. They are torn between two competing tasks.
4. **Meeting recordings are rarely revisited.** Long audio or video files are difficult to navigate. People know a key decision was made but cannot locate the 45-second window where it happened.
5. **No cross-platform, offline-capable solution exists for individuals.** Enterprise tools like Otter.ai, Fireflies, and Zoom AI are expensive, cloud-only, and lack speaker identity consistency across sessions.
6. **Language and accessibility barriers.** In a country like India with 22 official languages, meeting intelligence tools that only support English exclude a massive segment of professionals.

### Target Users

| User Type | Pain Point Solved by TalkTrack |
| :--- | :--- |
| Students and Study Groups | Automatic lecture notes, concept extraction, shared session links |
| Software Development Teams | Sprint planning tracking, decision logs, assignee-tagged action items |
| Medical Professionals | Clinical consultation notes, patient interaction records |
| Researchers | Interview transcription with speaker attribution, literature discussion logs |
| Freelancers and Consultants | Client meeting records, deliverable tracking, billing evidence |
| HR and Managers | Interview notes, performance review summaries, policy decision logs |

---

## 2. Proposed Solution

TalkTrack is a **cross-platform native application** (Mobile on iOS and Android via React Native, Desktop on Windows and macOS via Electron) that provides:
- **Real-time speaker-tagged transcription** -- Know not just *what* was said, but *who* said it, in under 500 milliseconds
- **AI-powered meeting summary** -- Structured executive summary auto-generated at session end
- **Action item extraction** -- Every commitment, task, and deadline extracted and attributed to a speaker
- **Offline-first architecture** -- Record without internet; sync and process when connected
- **Multi-user workspaces** -- Teams share sessions, assign follow-ups, and track history
- **Rich export** -- PDF and Markdown reports with one tap; shareable summary links

---

## 3. System Architecture

### High-Level Architecture (Layered View)
TalkTrack follows a **4-layer architecture**: Client Layer, API Gateway Layer, Service Layer, and Data Layer.

- **LAYER 1 -- CLIENT LAYER**
  React Native (Expo) -- iOS and Android | Electron + React + Vite -- Windows and macOS
  Shared TypeScript API Client (Axios + Zustand + WebSocket Class)
- **LAYER 2 -- API GATEWAY LAYER**
  FastAPI REST Endpoints | WebSocket Server (Live Streaming)
  JWT Authentication Middleware | Redis Rate Limiting
- **LAYER 3 -- AI SERVICE LAYER**
  Whisper STT Agent | PyAnnote Diarization Agent | LangChain Summarization Agent
  ChromaDB Vector Search | Celery + Redis Task Queue
- **LAYER 4 -- DATA LAYER**
  PostgreSQL (SQLAlchemy ORM) -- Users, Sessions, Transcripts, Action Items
  ChromaDB -- Vector Embeddings | Redis -- Cache and Queue | Local SQLite (Offline)

### Real-Time Audio Pipeline (Detailed Flow)
`Microphone Input` -> `Audio Chunker (100ms PCM)` -> `WebSocket Stream` -> `Whisper STT` -> `PyAnnote Diarization` -> `Merge Transcript + Speaker` -> `Live Captions (React)`, `ChromaDB Index`, `LangChain Summarize` -> `PDF and MD Export`

---

## 4. Data Flow Diagram

### Level 1 -- Main Processes

| Process ID | Process Name | Input | Output |
| :--- | :--- | :--- | :--- |
| P1 | User Authentication | Email, Password, OTP | JWT Access Token + Refresh Token |
| P2 | Session Management | User ID, Meeting Title, Config | Session ID, Recording State |
| P3 | Audio Ingestion and Streaming | Raw PCM Chunks via WebSocket | Buffered Audio Stream |
| P4 | Speech to Text | Audio Buffer (100ms chunks) | Raw Transcript Segments |
| P5 | Speaker Diarization | Audio Buffer + Transcript | Speaker-tagged Transcript |
| P6 | AI Summarization | Full Transcript + Speaker Map | Summary JSON (7 fields) |
| P7 | Vector Indexing | Transcript Chunks | ChromaDB Embeddings |
| P8 | Export and Share | Session Data + Template | PDF, Markdown, Share URL |
| P9 | Team Collaboration | Session ID + Invites | Shared Workspace, Role-based Access |

---

## 5. Database Design

### Entity Relationship Overview
The database uses **PostgreSQL** with **SQLAlchemy ORM**. The core entities are:

| Table | Primary Key | Key Fields |
| :--- | :--- | :--- |
| users | user_id (UUID) | email, password_hash, full_name, role, created_at, is_verified, profile_picture_url, plan_type |
| sessions | session_id (UUID) | user_id (FK), title, status, language, duration_seconds, created_at, ended_at, is_shared |
| transcripts | transcript_id (UUID) | session_id (FK), speaker_id, speaker_label, text, start_time_ms, end_time_ms, confidence |
| speakers | speaker_id (UUID) | session_id (FK), user_id (FK nullable), label, voice_embedding, display_name |
| summaries | summary_id (UUID) | session_id (FK), executive_summary, key_decisions, action_items_json, participants_json, generated_at |
| action_items | item_id (UUID) | session_id (FK), summary_id (FK), assignee_name, task_text, due_date, status, priority |
| workspaces | workspace_id (UUID) | owner_id (FK), name, plan, member_count, created_at |
| workspace_members | member_id (UUID) | workspace_id (FK), user_id (FK), role, joined_at |
| exports | export_id (UUID) | session_id (FK), user_id (FK), format (pdf or md), file_url, created_at |
| share_links | link_id (UUID) | session_id (FK), token, expires_at, view_count, is_active |

### User Data Schema (Per-User Stored Data)
```python
class User(Base):
    __tablename__ = "users"
    user_id       = Column(UUID, primary_key=True, default=uuid4)
    email         = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)  # bcrypt
    full_name     = Column(String, nullable=False)
    role          = Column(Enum("individual","team_admin","super_admin"))
    plan_type     = Column(Enum("free","pro","team"), default="free")
    is_verified   = Column(Boolean, default=False)
    created_at    = Column(DateTime, default=datetime.utcnow)
    last_login    = Column(DateTime)
    profile_pic   = Column(String, nullable=True)  # S3/CDN URL
    workspace_id  = Column(UUID, ForeignKey("workspaces.workspace_id"))
    total_minutes = Column(Integer, default=0)      # usage tracking
    monthly_quota = Column(Integer, default=300)    # free = 300 min/mo
```

---

## 6. Feature Specification

### Authentication and User Management
1. **Register:** Email, password (bcrypt hashed), full name, role selection. Email OTP verification on signup.
2. **Login:** Email + password. Returns JWT access token (15 min expiry) and refresh token (7 days). Stored securely.
3. **Refresh Token Rotation:** Every API call checks token expiry. Silent refresh happens in background.
4. **Forgot Password:** Email OTP flow. New password must meet strength policy.
5. **Profile Management:** Update display name, profile picture, language preference, notification settings.
6. **Account Deletion:** GDPR-compliant -- all recordings, transcripts, and summaries deleted on request.

### Session Recording
1. **Create Session:** Title, language (English or Hindi), participant count hint, workspace assignment.
2. **Live Recording:** Native microphone access. 100ms PCM chunks streamed via WebSocket to backend.
3. **Offline Recording:** Record locally when no internet. File stored in device storage. Auto-upload when connected.
4. **Pause and Resume:** Mid-session pause without losing context.
5. **File Upload:** Import existing MP3, WAV, or MP4 audio for processing (async via Celery).
6. **Session History:** Full list of past sessions with title, date, duration, status badges.

### Real-Time Transcription and Diarization
1. **Sub-500ms Latency:** Audio chunks processed in parallel. Whisper runs on server GPU or Apple MPS.
2. **Speaker Tags:** Each transcript line prefixed with Speaker 1, Speaker 2, etc. Users can rename after session.
3. **Live Captions View:** Scrolling real-time captions in the app UI. Color-coded per speaker.
4. **Confidence Score:** Each transcript segment shows a confidence percentage.
5. **Multi-Language:** English and Hindi supported in v1. Bilingual (code-switching) detection in v2.

### AI Summarization
Produces a structured JSON output with 7 fields:
- `executive_summary`: 3-5 sentence overview of the entire meeting
- `key_decisions`: Bulleted list of decisions made and who made them
- `action_items`: List of tasks with assignee name, task text, and suggested deadline
- `open_questions`: Questions raised but not resolved during the meeting
- `speaker_contributions`: Per-speaker word count, talk time percentage, topics raised
- `meeting_sentiment`: Overall tone (collaborative, tense, neutral) with explanation
- `follow_up_suggested`: AI-suggested agenda items for the next meeting

### Export and Sharing
1. **PDF Export:** Branded, paginated PDF with cover page, summary, full transcript, action items table.
2. **Markdown Export:** Plain text Markdown for Notion, Obsidian, GitHub, or Confluence paste.
3. **Share Link:** One-tap generate a shareable URL (token-based, expiry configurable 1 to 30 days).
4. **Email Report:** Send PDF to all session participants directly from the app.
5. **Calendar Integration:** (v2) Attach meeting notes directly to the Google Calendar or Outlook event.

### Team Workspaces
1. **Create Workspace:** Team admin creates workspace, invites members via email.
2. **Roles:** Admin (full access), Member (record and view), Viewer (view only).
3. **Shared Session Library:** All team recordings accessible to members in a shared feed.
4. **Action Item Tracking:** Assign action items from summaries to specific workspace members. Track status.
5. **Usage Dashboard:** Admin sees total minutes used, per-member activity, sessions this month.

---

## 7. Application Screens

### Mobile App Screens (React Native)
| Screen | Components and Actions |
| :--- | :--- |
| Splash Screen | App logo, loading indicator, auth token check |
| Register Screen | Full name, email, password, confirm password, role selector, OTP verify |
| Login Screen | Email, password, forgot password link, biometric login option |
| Home Dashboard | Recent sessions list, quick record button, usage stats card, workspace switcher |
| New Session Screen | Title input, language selector, participant count, recording mode |
| Live Recording Screen | Waveform visualizer, live caption feed, timer, pause and stop controls |
| Session Detail Screen | Summary cards (7 fields), full transcript, action items list with checkboxes |
| Export Screen | PDF preview, Markdown view, share link generator, email report button |
| Profile Screen | Name, email, plan badge, usage meter, logout |
| Workspace Screen | Team members list, shared sessions feed, action item tracker, invite member |
| Settings Screen | Language, notifications, offline mode toggle, data deletion request |

### Desktop App Screens (Electron + React)
| Screen | Additional Desktop Capabilities |
| :--- | :--- |
| Dashboard | Sidebar navigation, multi-session tabs, system tray integration |
| Live Recording | Multi-channel audio device selector, waveform visualizer per channel |
| Session Detail | Two-column layout (transcript left, summary right), inline editing |
| Export | Native PDF viewer, one-click file save via OS dialog |
| Workspace | Kanban board view for action items, calendar view for session history |

---

## 8. API Endpoint Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/auth/register` | Create new user account |
| POST | `/auth/login` | Login and receive JWT tokens |
| POST | `/auth/refresh` | Refresh access token using refresh token |
| POST | `/auth/logout` | Invalidate refresh token |
| POST | `/auth/forgot-password` | Send OTP for password reset |
| POST | `/auth/verify-otp` | Verify OTP and reset password |
| GET | `/users/me` | Get current user profile |
| PATCH | `/users/me` | Update profile fields |
| POST | `/sessions` | Create new recording session |
| GET | `/sessions` | List all sessions (paginated) |
| GET | `/sessions/{id}` | Get session detail with transcript and summary |
| DELETE | `/sessions/{id}` | Delete session and all associated data |
| POST | `/sessions/{id}/upload` | Upload audio file for async processing |
| POST | `/sessions/{id}/summarize` | Trigger AI summarization on completed session |
| GET | `/sessions/{id}/export/pdf` | Generate and download PDF report |
| GET | `/sessions/{id}/export/md` | Get Markdown export |
| POST | `/sessions/{id}/share` | Generate shareable link |
| GET | `/share/{token}` | Public view of shared session (no auth) |
| POST | `/workspaces` | Create a team workspace |
| POST | `/workspaces/{id}/invite` | Invite member to workspace |
| GET | `/workspaces/{id}/sessions` | List workspace shared sessions |
| PATCH | `/action-items/{id}` | Update action item status |
| WS | `/ws/session/{id}` | WebSocket endpoint for live audio streaming |

---

## 9. Security Design
1. **JWT with Refresh Token Rotation:** Access tokens expire in 15 minutes. Refresh tokens are single-use.
2. **Password Hashing:** bcrypt with salt rounds = 12.
3. **OTP Verification:** Email OTPs are 6-digit, time-limited (10 minutes), and single-use.
4. **Role-Based Access Control (RBAC):** Every API endpoint checks user role.
5. **Share Link Security:** Share tokens are cryptographically random 32-byte hex strings.
6. **Audio Data Privacy:** Raw audio chunks are never persisted. Only transcripts and summaries are stored.
7. **Rate Limiting:** Redis-backed rate limiting on all auth endpoints.
8. **HTTPS Everywhere:** All API calls use TLS 1.3. WebSocket connections use WSS.

---

## 10. Repository Structure

```text
talktrack/
├── backend/              # Python FastAPI server + AI Pipeline
│   ├── app/
│   │   ├── api/          # REST and WebSocket endpoints
│   │   ├── models/       # SQLAlchemy models
│   │   ├── services/     # AI Pipeline (Whisper, PyAnnote, LangChain)
│   │   └── websocket/    # Live streaming logic
│   └── docker-compose.yml
├── mobile/               # React Native Expo App
│   ├── src/screens/      # Dashboard, Recording, Session Detail UI
│   └── App.tsx           # Entry point + Navigation
├── desktop/              # Electron + React App
│   ├── src/              # React Views (Vite)
│   └── main/             # Electron Main Process
└── shared/               # Shared TS Library
    └── src/api/          # Axios Client, Zustand Auth, WebSocket Class
```

---

## 11. Testing Plan

| Test Type | Tool | What is Tested |
| :--- | :--- | :--- |
| Unit Tests | pytest | Individual service functions (Whisper, PyAnnote, LangChain, export) |
| API Tests | pytest + httpx | All REST endpoints, auth flows, error cases |
| WebSocket Tests | websockets library | Audio streaming, reconnection, chunk ordering |
| Integration Tests | pytest + Docker | Full pipeline: audio in -- summary out |
| Mobile E2E | Detox | Login, record session, view summary, export PDF |
| Desktop E2E | Playwright | Same flows as mobile via Electron window |
| Demo Script | demo_script.py | Simulates 3-minute meeting without microphone; prints full output |
| Load Test | Locust | 100 concurrent WebSocket connections, latency under load |

---

## 12. Future Scope
1. **Bilingual and Code-Switching Support:** Detect mid-sentence language switches between Hindi and English.
2. **Speaker Identity Persistence:** Automatically recognize known speakers across different sessions.
3. **Calendar Integration:** Pull meeting metadata from Google Calendar and Outlook.
4. **Real-Time Action Item Notifications:** Push notification when an action item assigned to you is created.
5. **On-Device Processing:** Run Whisper Tiny and lightweight diarization fully on-device.
6. **Voice Query:** Ask questions about a past meeting using voice input via ChromaDB + LLM.
7. **Video Conferencing Plugin:** Zoom, Google Meet, and Microsoft Teams integration.

---

## ⚙️ How to Run Locally

This project is structured as a monorepo containing three core environments: Backend, Mobile, and Desktop. They share a common TypeScript API client located in the `shared/` directory.

### 1. Start the Backend Infrastructure
The backend requires PostgreSQL, Redis, ChromaDB, and a Celery worker. We have bundled this all into a single Docker Compose setup.

1. Copy the environment variables template:
   ```bash
   cp .env.example .env
   ```
2. Fill in the required API keys inside `.env` (e.g., `OPENAI_API_KEY`, `HF_TOKEN` for PyAnnote).
3. Start the entire backend infrastructure:
   ```bash
   docker-compose up --build
   ```
   *The FastAPI server will be available at `http://localhost:8000`.*

### 2. Install Frontend Dependencies
Before running the clients, ensure all NPM packages are installed across the monorepo:

```bash
cd shared && npm install
cd ../mobile && npm install --legacy-peer-deps
cd ../desktop && npm install
```

### 3. Run the Mobile App (React Native / Expo)
To run the mobile app and test it on your physical device using the Expo Go app:

```bash
cd mobile
npm start
```
*Scan the QR code that appears in the terminal using the Expo Go app on iOS or Android.*

### 4. Run the Desktop App (Electron)
To run the desktop application locally for development:

```bash
cd desktop
npm run dev
```
*This will spin up the Vite dev server and launch the native Electron window.*