export interface User {
  id: string;
  email: string;
  full_name: string;
  organization?: string;
  role: 'host' | 'participant' | 'admin';
  avatar_url?: string;
}

export interface Session {
  id: string;
  title: string;
  meeting_type?: string;
  status: 'recording' | 'processing' | 'done' | 'failed';
  duration_seconds: number;
  speaker_count: number;
  created_at: string;
  audio_url?: string;
}

export interface Speaker {
  id: string;
  session_id: string;
  speaker_index: number;
  display_name: string;
  talk_time_seconds: number;
}
