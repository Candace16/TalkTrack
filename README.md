\documentclass[a4paper,11pt]{article}

\usepackage[a4paper, top=1in, bottom=1in, left=1in, right=1in]{geometry}
\usepackage{titlesec}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage[table]{xcolor}
\usepackage{tabularx}
\usepackage{booktabs}
\usepackage{array}
\usepackage{fancyhdr}
\usepackage{graphicx}
\usepackage{tikz}
\usepackage{pgf}
\usetikzlibrary{shapes.geometric, arrows.meta, positioning, fit, backgrounds}
\usepackage{mdframed}
\usepackage{listings}
\usepackage{courier}
\usepackage[T1]{fontenc}

\input{glyphtounicode}
\pdfgentounicode=1

% Colors
\definecolor{primary}{HTML}{1A2E4A}
\definecolor{accent}{HTML}{F59E0B}
\definecolor{lightgray}{HTML}{F3F4F6}
\definecolor{darkgray}{HTML}{374151}
\definecolor{codeblue}{HTML}{1D4ED8}
\definecolor{codered}{HTML}{DC2626}
\definecolor{codegreen}{HTML}{059669}
\definecolor{bordercolor}{HTML}{D1D5DB}

% Hyperref setup
\hypersetup{
  colorlinks=true,
  linkcolor=primary,
  urlcolor=codeblue,
  pdftitle={TalkTrack -- Project Documentation},
  pdfauthor={Sujal Joshi}
}

% Section formatting
\titleformat{\section}{\Large\bfseries\color{primary}}{}{0em}{}[\color{accent}\titlerule]
\titleformat{\subsection}{\large\bfseries\color{darkgray}}{}{0em}{}
\titleformat{\subsubsection}{\normalsize\bfseries\color{darkgray}}{}{0em}{}

\titlespacing{\section}{0pt}{16pt}{8pt}
\titlespacing{\subsection}{0pt}{12pt}{4pt}
\titlespacing{\subsubsection}{0pt}{8pt}{4pt}

% Header/Footer
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\small\color{darkgray}\textbf{TalkTrack} -- Project Documentation}
\fancyhead[R]{\small\color{darkgray}Sujal Joshi}
\fancyfoot[C]{\small\color{darkgray}\thepage}
\renewcommand{\headrulewidth}{0.5pt}

% Code listing style
\lstset{
  basicstyle=\ttfamily\small,
  backgroundcolor=\color{lightgray},
  frame=single,
  framerule=0pt,
  rulecolor=\color{bordercolor},
  breaklines=true,
  keywordstyle=\color{codeblue}\bfseries,
  commentstyle=\color{codegreen},
  stringstyle=\color{codered},
  showstringspaces=false,
  xleftmargin=8pt,
  xrightmargin=8pt,
  aboveskip=8pt,
  belowskip=8pt
}

% Info box
\newmdenv[
  backgroundcolor=lightgray,
  linecolor=accent,
  linewidth=2pt,
  leftline=true,
  rightline=false,
  topline=false,
  bottomline=false,
  innerleftmargin=12pt,
  innerrightmargin=8pt,
  innertopmargin=8pt,
  innerbottommargin=8pt
]{infobox}

% TikZ arrow styles
\tikzset{
  block/.style={rectangle, rounded corners=4pt, draw=primary, fill=lightgray,
    text width=5em, text centered, minimum height=2.5em, font=\small},
  wideblock/.style={rectangle, rounded corners=4pt, draw=primary, fill=lightgray,
    text width=7em, text centered, minimum height=2.5em, font=\small},
  accentblock/.style={rectangle, rounded corners=4pt, draw=accent, fill=accent!15,
    text width=5em, text centered, minimum height=2.5em, font=\small\bfseries},
  arrow/.style={-Stealth, thick, color=primary},
  dasharrow/.style={-Stealth, thick, color=accent, dashed}
}

%----------------------------
\begin{document}

% ==================== TITLE PAGE ====================
\begin{titlepage}
\centering
\vspace*{2cm}
{\color{primary}\rule{\textwidth}{2pt}}\\[0.5cm]
{\Huge\bfseries\color{primary} TalkTrack}\\[0.3cm]
{\Large\color{darkgray} Real-Time Meeting Intelligence with Speaker Diarization}\\[0.2cm]
{\color{accent}\rule{\textwidth}{1pt}}\\[1.5cm]

\begin{infobox}
\centering
\textbf{Project Type:} Cross-Platform Native Application (Mobile + Desktop)\\[4pt]
\textbf{Tech Stack:} Python, FastAPI, WebSockets, OpenAI Whisper, PyAnnote, LangChain, React Native, Electron\\[4pt]
\textbf{Author:} Sujal Joshi \quad|\quad \textbf{Institution:} Graphic Era Hill University\\[4pt]
\textbf{Duration:} November 2025 -- Present
\end{infobox}

\vspace{1.5cm}
{\large\color{darkgray}
\begin{tabular}{ll}
\textbf{Email:} & sujaljoshi280@gmail.com \\[4pt]
\textbf{GitHub:} & github.com/sujaljoshi19 \\[4pt]
\textbf{LinkedIn:} & linkedin.com/in/sujal-joshi-968533308 \\
\end{tabular}
}

\vfill
{\color{primary}\rule{\textwidth}{2pt}}
\end{titlepage}

% ==================== TABLE OF CONTENTS ====================
\tableofcontents
\newpage

% ==================== 1. PROBLEM STATEMENT ====================
\section{Problem Statement}

\subsection{The Core Problem}

Every day, professionals, students, researchers, and teams sit through hours of meetings. The core problem is not that meetings happen -- it is what happens \textit{after} them.

\begin{infobox}
\textbf{Key Statistics:}
\begin{itemize}[noitemsep]
  \item Professionals attend an average of \textbf{62 meetings per month} and consider \textbf{31 of them unproductive}
  \item Over \textbf{37 billion USD} is lost annually in the USA alone due to unproductive meetings
  \item \textbf{73\% of people} admit to doing other work during meetings
  \item Only \textbf{15\% of meetings} result in documented, actionable follow-ups
\end{itemize}
\end{infobox}

\vspace{8pt}

The specific pain points that TalkTrack is designed to solve are:

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{No clear record of who said what.} In a 10-person meeting, tracking which person made which decision, raised which concern, or accepted which task is nearly impossible manually. Notes become vague and attribution is lost.

  \item \textbf{Action items fall through the cracks.} Commitments made verbally in meetings are forgotten within 24 hours. Without a structured extraction system, follow-through is left entirely to human memory.

  \item \textbf{Manual note-taking is cognitively expensive.} A person assigned to take notes cannot simultaneously participate, listen deeply, or contribute. They are torn between two competing tasks.

  \item \textbf{Meeting recordings are rarely revisited.} Long audio or video files are difficult to navigate. People know a key decision was made but cannot locate the 45-second window where it happened.

  \item \textbf{No cross-platform, offline-capable solution exists for individuals.} Enterprise tools like Otter.ai, Fireflies, and Zoom AI are expensive, cloud-only, and lack speaker identity consistency across sessions.

  \item \textbf{Language and accessibility barriers.} In a country like India with 22 official languages, meeting intelligence tools that only support English exclude a massive segment of professionals.
\end{enumerate}

\subsection{Target Users}

\begin{center}
\begin{tabularx}{\textwidth}{|l|X|}
\hline
\rowcolor{primary!10}
\textbf{User Type} & \textbf{Pain Point Solved by TalkTrack} \\
\hline
Students and Study Groups & Automatic lecture notes, concept extraction, shared session links \\
\hline
Software Development Teams & Sprint planning tracking, decision logs, assignee-tagged action items \\
\hline
Medical Professionals & Clinical consultation notes, patient interaction records \\
\hline
Researchers & Interview transcription with speaker attribution, literature discussion logs \\
\hline
Freelancers and Consultants & Client meeting records, deliverable tracking, billing evidence \\
\hline
HR and Managers & Interview notes, performance review summaries, policy decision logs \\
\hline
\end{tabularx}
\end{center}

% ==================== 2. PROPOSED SOLUTION ====================
\section{Proposed Solution}

TalkTrack is a \textbf{cross-platform native application} (Mobile on iOS and Android via React Native, Desktop on Windows and macOS via Electron) that provides:

\begin{itemize}[leftmargin=*]
  \item \textbf{Real-time speaker-tagged transcription} -- Know not just \textit{what} was said, but \textit{who} said it, in under 500 milliseconds
  \item \textbf{AI-powered meeting summary} -- Structured executive summary auto-generated at session end
  \item \textbf{Action item extraction} -- Every commitment, task, and deadline extracted and attributed to a speaker
  \item \textbf{Offline-first architecture} -- Record without internet; sync and process when connected
  \item \textbf{Multi-user workspaces} -- Teams share sessions, assign follow-ups, and track history
  \item \textbf{Rich export} -- PDF and Markdown reports with one tap; shareable summary links
\end{itemize}

% ==================== 3. SYSTEM ARCHITECTURE ====================
\section{System Architecture}

\subsection{High-Level Architecture (Layered View)}

TalkTrack follows a \textbf{4-layer architecture}: Client Layer, API Gateway Layer, Service Layer, and Data Layer.

\vspace{12pt}
\begin{center}
\begin{tikzpicture}[node distance=0.6cm]

  % Layer 1 - Client
  \node[draw=primary, fill=accent!10, rounded corners=6pt, text width=14cm,
    minimum height=1.8cm, text centered, font=\bfseries\small] (L1)
    {LAYER 1 -- CLIENT LAYER\\[4pt]
    \normalfont\small
    React Native (Expo) -- iOS and Android \quad|\quad Electron + React + Vite -- Windows and macOS\\
    Shared TypeScript API Client (Axios + Zustand + WebSocket Class)};

  % Layer 2 - API Gateway
  \node[draw=primary, fill=lightgray, rounded corners=6pt, text width=14cm,
    minimum height=1.8cm, text centered, font=\bfseries\small, below=of L1] (L2)
    {LAYER 2 -- API GATEWAY LAYER\\[4pt]
    \normalfont\small
    FastAPI REST Endpoints \quad|\quad WebSocket Server (Live Streaming)\\
    JWT Authentication Middleware \quad|\quad Redis Rate Limiting};

  % Layer 3 - Service
  \node[draw=primary, fill=lightgray, rounded corners=6pt, text width=14cm,
    minimum height=1.8cm, text centered, font=\bfseries\small, below=of L2] (L3)
    {LAYER 3 -- AI SERVICE LAYER\\[4pt]
    \normalfont\small
    Whisper STT Agent \quad|\quad PyAnnote Diarization Agent \quad|\quad LangChain Summarization Agent\\
    ChromaDB Vector Search \quad|\quad Celery + Redis Task Queue};

  % Layer 4 - Data
  \node[draw=primary, fill=primary!10, rounded corners=6pt, text width=14cm,
    minimum height=1.8cm, text centered, font=\bfseries\small, below=of L3] (L4)
    {LAYER 4 -- DATA LAYER\\[4pt]
    \normalfont\small
    PostgreSQL (SQLAlchemy ORM) -- Users, Sessions, Transcripts, Action Items\\
    ChromaDB -- Vector Embeddings \quad|\quad Redis -- Cache and Queue \quad|\quad Local SQLite (Offline)};

  % Arrows
  \draw[arrow] (L1) -- (L2);
  \draw[arrow] (L2) -- (L3);
  \draw[arrow] (L3) -- (L4);

\end{tikzpicture}
\end{center}

\subsection{Real-Time Audio Pipeline (Detailed Flow)}

\vspace{12pt}
\begin{center}
\begin{tikzpicture}[node distance=0.5cm and 0.4cm]

  \node[accentblock, text width=4em] (mic) {Microphone Input};
  \node[block, text width=4.5em, right=of mic] (chunk) {Audio Chunker (100ms PCM)};
  \node[block, text width=4.5em, right=of chunk] (ws) {WebSocket Stream};
  \node[block, text width=4.5em, right=of ws] (whisper) {Whisper STT};
  \node[block, text width=4.5em, right=of whisper] (pyannote) {PyAnnote Diarization};

  \node[block, text width=4.5em, below=1.2cm of pyannote] (merge) {Merge Transcript + Speaker};
  \node[block, text width=4.5em, left=of merge] (caption) {Live Captions (React)};
  \node[block, text width=4.5em, left=of caption] (chroma) {ChromaDB Index};
  \node[accentblock, text width=4.5em, left=of chroma] (langchain) {LangChain Summarize};
  \node[block, text width=4.5em, left=of langchain] (export) {PDF and MD Export};

  \draw[arrow] (mic) -- (chunk);
  \draw[arrow] (chunk) -- (ws);
  \draw[arrow] (ws) -- (whisper);
  \draw[arrow] (whisper) -- (pyannote);
  \draw[arrow] (pyannote) -- (merge);
  \draw[arrow] (merge) -- (caption);
  \draw[arrow] (merge) -- (chroma);
  \draw[arrow] (chroma) -- (langchain);
  \draw[arrow] (langchain) -- (export);
  \draw[dasharrow] (caption) -- (chroma);

\end{tikzpicture}
\end{center}

% ==================== 4. DATA FLOW DIAGRAM ====================
\section{Data Flow Diagram}

\subsection{Level 0 -- Context Diagram}

\vspace{10pt}
\begin{center}
\begin{tikzpicture}[node distance=2.5cm]

  \node[draw=primary, circle, fill=accent!15, minimum size=3cm, font=\bfseries\small,
    text centered, text width=2.5cm] (system) {TALKTRACK SYSTEM};

  \node[draw=codeblue, rectangle, fill=codeblue!10, minimum width=2.2cm,
    minimum height=1cm, font=\small, left=3.5cm of system] (user) {Meeting User};
  \node[draw=codeblue, rectangle, fill=codeblue!10, minimum width=2.2cm,
    minimum height=1cm, font=\small, right=3.5cm of system] (team) {Team Members};
  \node[draw=codeblue, rectangle, fill=codeblue!10, minimum width=2.2cm,
    minimum height=1cm, font=\small, above=2.5cm of system] (admin) {Admin};
  \node[draw=codeblue, rectangle, fill=codeblue!10, minimum width=2.2cm,
    minimum height=1cm, font=\small, below=2.5cm of system] (openai) {OpenAI and HF APIs};

  \draw[arrow] (user) -- node[above, font=\tiny]{Audio + Profile} (system);
  \draw[arrow] (system) -- node[below, font=\tiny]{Transcript + Summary} (user);
  \draw[arrow] (system) -- node[above, font=\tiny]{Shared Session Link} (team);
  \draw[arrow] (team) -- node[below, font=\tiny]{Access Request} (system);
  \draw[arrow] (admin) -- node[right, font=\tiny]{Manage Users} (system);
  \draw[arrow] (system) -- node[left, font=\tiny]{Reports} (admin);
  \draw[arrow] (system) -- node[right, font=\tiny]{STT and Summarize Request} (openai);
  \draw[arrow] (openai) -- node[left, font=\tiny]{Transcript and Summary} (system);

\end{tikzpicture}
\end{center}

\subsection{Level 1 -- Main Processes}

\begin{center}
\begin{tabularx}{\textwidth}{|c|l|X|X|}
\hline
\rowcolor{primary!10}
\textbf{Process ID} & \textbf{Process Name} & \textbf{Input} & \textbf{Output} \\
\hline
P1 & User Authentication & Email, Password, OTP & JWT Access Token + Refresh Token \\
\hline
P2 & Session Management & User ID, Meeting Title, Config & Session ID, Recording State \\
\hline
P3 & Audio Ingestion and Streaming & Raw PCM Chunks via WebSocket & Buffered Audio Stream \\
\hline
P4 & Speech to Text & Audio Buffer (100ms chunks) & Raw Transcript Segments \\
\hline
P5 & Speaker Diarization & Audio Buffer + Transcript & Speaker-tagged Transcript \\
\hline
P6 & AI Summarization & Full Transcript + Speaker Map & Summary JSON (7 fields) \\
\hline
P7 & Vector Indexing & Transcript Chunks & ChromaDB Embeddings \\
\hline
P8 & Export and Share & Session Data + Template & PDF, Markdown, Share URL \\
\hline
P9 & Team Collaboration & Session ID + Invites & Shared Workspace, Role-based Access \\
\hline
\end{tabularx}
\end{center}

% ==================== 5. DATABASE DESIGN ====================
\section{Database Design}

\subsection{Entity Relationship Overview}

The database uses \textbf{PostgreSQL} with \textbf{SQLAlchemy ORM}. The core entities are:

\vspace{10pt}
\begin{center}
\begin{tabularx}{\textwidth}{|l|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Table} & \textbf{Primary Key} & \textbf{Key Fields} \\
\hline
users & user\_id (UUID) & email, password\_hash, full\_name, role, created\_at, is\_verified, profile\_picture\_url, plan\_type \\
\hline
sessions & session\_id (UUID) & user\_id (FK), title, status, language, duration\_seconds, created\_at, ended\_at, is\_shared \\
\hline
transcripts & transcript\_id (UUID) & session\_id (FK), speaker\_id, speaker\_label, text, start\_time\_ms, end\_time\_ms, confidence \\
\hline
speakers & speaker\_id (UUID) & session\_id (FK), user\_id (FK nullable), label, voice\_embedding, display\_name \\
\hline
summaries & summary\_id (UUID) & session\_id (FK), executive\_summary, key\_decisions, action\_items\_json, participants\_json, generated\_at \\
\hline
action\_items & item\_id (UUID) & session\_id (FK), summary\_id (FK), assignee\_name, task\_text, due\_date, status, priority \\
\hline
workspaces & workspace\_id (UUID) & owner\_id (FK), name, plan, member\_count, created\_at \\
\hline
workspace\_members & member\_id (UUID) & workspace\_id (FK), user\_id (FK), role, joined\_at \\
\hline
exports & export\_id (UUID) & session\_id (FK), user\_id (FK), format (pdf or md), file\_url, created\_at \\
\hline
share\_links & link\_id (UUID) & session\_id (FK), token, expires\_at, view\_count, is\_active \\
\hline
\end{tabularx}
\end{center}

\subsection{User Data Schema (Per-User Stored Data)}

Each user in the system has the following data stored:

\begin{lstlisting}[language=Python, caption=User schema (SQLAlchemy)]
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
\end{lstlisting}

% ==================== 6. FEATURES ====================
\section{Feature Specification}

\subsection{Authentication and User Management}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{Register:} Email, password (bcrypt hashed), full name, role selection. Email OTP verification on signup.
  \item \textbf{Login:} Email + password. Returns JWT access token (15 min expiry) and refresh token (7 days). Stored securely in Keychain (iOS), Keystore (Android), or OS credential manager (Desktop).
  \item \textbf{Refresh Token Rotation:} Every API call checks token expiry. Silent refresh happens in background. Old refresh tokens are invalidated on use (rotation prevents replay attacks).
  \item \textbf{Forgot Password:} Email OTP flow. New password must meet strength policy.
  \item \textbf{Profile Management:} Update display name, profile picture, language preference, notification settings.
  \item \textbf{Account Deletion:} GDPR-compliant -- all recordings, transcripts, and summaries deleted on request.
\end{enumerate}

\subsection{Session Recording}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{Create Session:} Title, language (English or Hindi), participant count hint, workspace assignment.
  \item \textbf{Live Recording:} Native microphone access. 100ms PCM chunks streamed via WebSocket to backend.
  \item \textbf{Offline Recording:} Record locally when no internet. File stored in device storage. Auto-upload and process when connectivity resumes.
  \item \textbf{Pause and Resume:} Mid-session pause without losing context. Speaker embeddings maintained across pause.
  \item \textbf{File Upload:} Import existing MP3, WAV, or MP4 audio for processing (async via Celery).
  \item \textbf{Session History:} Full list of past sessions with title, date, duration, status badges.
\end{enumerate}

\subsection{Real-Time Transcription and Diarization}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{Sub-500ms Latency:} Audio chunks processed in parallel. Whisper runs on server GPU or Apple MPS.
  \item \textbf{Speaker Tags:} Each transcript line prefixed with Speaker 1, Speaker 2, etc. Users can rename after session.
  \item \textbf{Live Captions View:} Scrolling real-time captions in the app UI. Color-coded per speaker.
  \item \textbf{Confidence Score:} Each transcript segment shows a confidence percentage. Low-confidence segments flagged for review.
  \item \textbf{Multi-Language:} English and Hindi supported in v1. Bilingual (code-switching) detection in v2.
\end{enumerate}

\subsection{AI Summarization}

The LangChain summarization pipeline produces a structured JSON output with 7 fields:

\begin{center}
\begin{tabularx}{\textwidth}{|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Field} & \textbf{Description} \\
\hline
executive\_summary & 3-5 sentence overview of the entire meeting \\
\hline
key\_decisions & Bulleted list of decisions made and who made them \\
\hline
action\_items & List of tasks with assignee name, task text, and suggested deadline \\
\hline
open\_questions & Questions raised but not resolved during the meeting \\
\hline
speaker\_contributions & Per-speaker word count, talk time percentage, topics raised \\
\hline
meeting\_sentiment & Overall tone (collaborative, tense, neutral) with explanation \\
\hline
follow\_up\_suggested & AI-suggested agenda items for the next meeting \\
\hline
\end{tabularx}
\end{center}

\subsection{Export and Sharing}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{PDF Export:} Branded, paginated PDF with cover page, summary, full transcript, action items table.
  \item \textbf{Markdown Export:} Plain text Markdown for Notion, Obsidian, GitHub, or Confluence paste.
  \item \textbf{Share Link:} One-tap generate a shareable URL (token-based, expiry configurable 1 to 30 days). Viewer sees read-only summary and transcript. No account required to view.
  \item \textbf{Email Report:} Send PDF to all session participants directly from the app.
  \item \textbf{Calendar Integration:} (v2) Attach meeting notes directly to the Google Calendar or Outlook event.
\end{enumerate}

\subsection{Team Workspaces}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{Create Workspace:} Team admin creates workspace, invites members via email.
  \item \textbf{Roles:} Admin (full access), Member (record and view), Viewer (view only).
  \item \textbf{Shared Session Library:} All team recordings accessible to members in a shared feed.
  \item \textbf{Action Item Tracking:} Assign action items from summaries to specific workspace members. Track status (pending, in progress, done).
  \item \textbf{Usage Dashboard:} Admin sees total minutes used, per-member activity, sessions this month.
\end{enumerate}

% ==================== 7. APP SCREENS ====================
\section{Application Screens}

\subsection{Mobile App Screens (React Native)}

\begin{center}
\begin{tabularx}{\textwidth}{|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Screen} & \textbf{Components and Actions} \\
\hline
Splash Screen & App logo, loading indicator, auth token check \\
\hline
Register Screen & Full name, email, password, confirm password, role selector, OTP verify \\
\hline
Login Screen & Email, password, forgot password link, biometric login option \\
\hline
Home Dashboard & Recent sessions list, quick record button, usage stats card, workspace switcher \\
\hline
New Session Screen & Title input, language selector, participant count, recording mode (live or upload) \\
\hline
Live Recording Screen & Waveform visualizer, live caption feed (color-coded by speaker), timer, pause and stop controls \\
\hline
Session Detail Screen & Summary cards (7 fields), full transcript (speaker-tagged), action items list with checkboxes \\
\hline
Export Screen & PDF preview, Markdown view, share link generator, email report button \\
\hline
Profile Screen & Name, email, plan badge, usage meter (minutes used/quota), logout \\
\hline
Workspace Screen & Team members list, shared sessions feed, action item tracker, invite member \\
\hline
Settings Screen & Language, notifications, offline mode toggle, data deletion request \\
\hline
\end{tabularx}
\end{center}

\subsection{Desktop App Screens (Electron + React)}

\begin{center}
\begin{tabularx}{\textwidth}{|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Screen} & \textbf{Additional Desktop Capabilities} \\
\hline
Dashboard & Sidebar navigation, multi-session tabs, system tray integration \\
\hline
Live Recording & Multi-channel audio device selector, waveform visualizer per channel, full-screen caption mode \\
\hline
Session Detail & Two-column layout (transcript left, summary right), inline editing of speaker names \\
\hline
Export & Native PDF viewer, one-click file save via OS dialog, drag-and-drop to Finder or Explorer \\
\hline
Workspace & Kanban board view for action items, calendar view for session history \\
\hline
\end{tabularx}
\end{center}

% ==================== 8. API ENDPOINTS ====================
\section{API Endpoint Reference}

\begin{center}
\begin{tabularx}{\textwidth}{|l|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Method} & \textbf{Endpoint} & \textbf{Description} \\
\hline
POST & /auth/register & Create new user account \\
\hline
POST & /auth/login & Login and receive JWT tokens \\
\hline
POST & /auth/refresh & Refresh access token using refresh token \\
\hline
POST & /auth/logout & Invalidate refresh token \\
\hline
POST & /auth/forgot-password & Send OTP for password reset \\
\hline
POST & /auth/verify-otp & Verify OTP and reset password \\
\hline
GET & /users/me & Get current user profile \\
\hline
PATCH & /users/me & Update profile fields \\
\hline
POST & /sessions & Create new recording session \\
\hline
GET & /sessions & List all sessions (paginated) \\
\hline
GET & /sessions/\{id\} & Get session detail with transcript and summary \\
\hline
DELETE & /sessions/\{id\} & Delete session and all associated data \\
\hline
POST & /sessions/\{id\}/upload & Upload audio file for async processing \\
\hline
POST & /sessions/\{id\}/summarize & Trigger AI summarization on completed session \\
\hline
GET & /sessions/\{id\}/export/pdf & Generate and download PDF report \\
\hline
GET & /sessions/\{id\}/export/md & Get Markdown export \\
\hline
POST & /sessions/\{id\}/share & Generate shareable link \\
\hline
GET & /share/\{token\} & Public view of shared session (no auth) \\
\hline
POST & /workspaces & Create a team workspace \\
\hline
POST & /workspaces/\{id\}/invite & Invite member to workspace \\
\hline
GET & /workspaces/\{id\}/sessions & List workspace shared sessions \\
\hline
PATCH & /action-items/\{id\} & Update action item status \\
\hline
WS & /ws/session/\{id\} & WebSocket endpoint for live audio streaming \\
\hline
\end{tabularx}
\end{center}

% ==================== 9. SECURITY ====================
\section{Security Design}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{JWT with Refresh Token Rotation:} Access tokens expire in 15 minutes. Refresh tokens are single-use and rotated on every refresh call, preventing replay attacks.
  \item \textbf{Password Hashing:} bcrypt with salt rounds = 12. Passwords never stored in plaintext.
  \item \textbf{OTP Verification:} Email OTPs are 6-digit, time-limited (10 minutes), and single-use. Stored as hashed values in Redis.
  \item \textbf{Role-Based Access Control (RBAC):} Every API endpoint checks user role (individual, team\_admin, super\_admin) before processing.
  \item \textbf{Share Link Security:} Share tokens are cryptographically random 32-byte hex strings. Expiry enforced server-side. View count tracked.
  \item \textbf{Audio Data Privacy:} Raw audio chunks are never persisted. Only transcripts and summaries are stored. Users can request deletion of all data at any time (GDPR Article 17).
  \item \textbf{Rate Limiting:} Redis-backed rate limiting on all auth endpoints (5 attempts per minute per IP).
  \item \textbf{HTTPS Everywhere:} All API calls use TLS 1.3. WebSocket connections use WSS.
\end{enumerate}

% ==================== 10. PROJECT STRUCTURE ====================
\section{Repository Structure}

\begin{lstlisting}[caption=Monorepo folder structure]
talktrack/
|-- backend/
|   |-- app/
|   |   |-- api/           # REST routes (auth, sessions, workspaces, export)
|   |   |-- models/        # SQLAlchemy ORM models
|   |   |-- services/
|   |   |   |-- whisper_service.py      # OpenAI Whisper STT
|   |   |   |-- diarization_service.py # PyAnnote speaker diarization
|   |   |   |-- langchain_service.py   # LangChain summarization agent
|   |   |   |-- export_service.py      # PDF and Markdown generation
|   |   |   |-- vector_service.py      # ChromaDB indexing and search
|   |   |-- websocket/     # Live audio streaming handler
|   |   |-- tasks/         # Celery async tasks
|   |   |-- auth/          # JWT + bcrypt + OTP logic
|   |   |-- core/          # Config, database, middleware
|   |-- docker-compose.yml
|   |-- requirements.txt
|   |-- .env.example
|
|-- mobile/               # React Native (Expo)
|   |-- src/
|   |   |-- screens/       # All app screens listed in Section 7
|   |   |-- components/    # Waveform, CaptionFeed, SummaryCard, ActionItem
|   |   |-- hooks/         # useAudio, useWebSocket, useSession
|   |   |-- store/         # Zustand state (auth, sessions, workspace)
|   |   |-- navigation/    # React Navigation stack and tab config
|   |-- App.tsx
|
|-- desktop/              # Electron + React + Vite
|   |-- main/             # Electron main process (IPC, tray, native APIs)
|   |-- src/              # React renderer (same components as mobile)
|   |-- vite.config.ts
|
|-- shared/               # Shared TypeScript library
|   |-- src/
|   |   |-- api/           # Axios client with token refresh interceptor
|   |   |-- websocket/     # WebSocket class (audio streaming)
|   |   |-- types/         # Shared TypeScript interfaces
|
|-- TESTING.md
|-- demo_script.py
\end{lstlisting}




% ==================== 13. TESTING ====================
\section{Testing Plan}

\begin{center}
\begin{tabularx}{\textwidth}{|l|l|X|}
\hline
\rowcolor{primary!10}
\textbf{Test Type} & \textbf{Tool} & \textbf{What is Tested} \\
\hline
Unit Tests & pytest & Individual service functions (Whisper, PyAnnote, LangChain, export) \\
\hline
API Tests & pytest + httpx & All REST endpoints, auth flows, error cases \\
\hline
WebSocket Tests & websockets library & Audio streaming, reconnection, chunk ordering \\
\hline
Integration Tests & pytest + Docker & Full pipeline: audio in -- summary out \\
\hline
Mobile E2E & Detox & Login, record session, view summary, export PDF \\
\hline
Desktop E2E & Playwright & Same flows as mobile via Electron window \\
\hline
Demo Script & demo\_script.py & Simulates 3-minute meeting without microphone; prints full output \\
\hline
Load Test & Locust & 100 concurrent WebSocket connections, latency under load \\
\hline
\end{tabularx}
\end{center}

% ==================== 14. FUTURE SCOPE ====================
\section{Future Scope}

\begin{enumerate}[leftmargin=*, label=\textbf{\arabic{enumi}.}]
  \item \textbf{Bilingual and Code-Switching Support:} Detect mid-sentence language switches between Hindi and English using a custom language identification layer before Whisper transcription.
  \item \textbf{Speaker Identity Persistence:} Using stored voice embeddings, automatically recognize known speakers across different sessions without requiring re-labeling.
  \item \textbf{Calendar Integration:} Pull meeting metadata from Google Calendar and Outlook; auto-attach TalkTrack notes to the calendar event after session ends.
  \item \textbf{Real-Time Action Item Notifications:} Push notification when an action item assigned to you is created during a meeting you are not attending.
  \item \textbf{On-Device Processing:} Run Whisper Tiny and a lightweight diarization model entirely on-device (iOS Neural Engine, Android NNAPI) for fully offline processing without cloud dependency.
  \item \textbf{Voice Query:} Ask questions about a past meeting using voice input. System retrieves relevant transcript chunks via ChromaDB and answers using the LLM.
  \item \textbf{Video Conferencing Plugin:} Zoom, Google Meet, and Microsoft Teams integration to auto-join and transcribe without any manual recording.
\end{enumerate}

\vspace{1cm}
\noindent{\color{accent}\rule{\textwidth}{1pt}}
\vspace{4pt}

\end{document}