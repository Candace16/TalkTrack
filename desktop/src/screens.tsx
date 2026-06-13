import React, { useState, useEffect } from 'react';
import { useAuthStore, apiClient, Session, TalkTrackWebSocket } from '@talktrack/shared';
import { useNavigate, useParams } from 'react-router-dom';

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('username', email);
      formData.append('password', password);
      const res = await apiClient.post('/auth/login', formData);
      const userRes = await apiClient.get('/auth/me', { headers: { Authorization: `Bearer ${res.data.access_token}` } });
      login(userRes.data, res.data.access_token);
      navigate('/');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '100px auto' }} className="card">
      <h2 style={{ color: 'var(--primary)', marginBottom: 20 }}>TalkTrack Login</h2>
      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn" style={{ width: '100%' }}>Sign In</button>
      </form>
    </div>
  );
};

export const DashboardScreen = () => {
  const { user, token } = useAuthStore();
  const [sessions, setSessions] = useState<Session[]>([]);

  useEffect(() => {
    apiClient.get('/sessions', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSessions(res.data.slice(0, 5)))
      .catch(console.error);
  }, [token]);

  return (
    <div>
      <h1 style={{ marginBottom: 40 }}>Welcome, {user?.full_name}</h1>
      <div style={{ display: 'flex', gap: 20, marginBottom: 40 }}>
        <div className="card" style={{ flex: 1 }}>
          <h2 style={{ color: 'var(--secondary)' }}>{sessions.length}</h2>
          <p>Total Sessions</p>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <h2 style={{ color: 'var(--secondary)' }}>12</h2>
          <p>Action Items</p>
        </div>
      </div>
      <div className="card">
        <h3>Recent Sessions</h3>
        {sessions.map(s => (
          <div key={s.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--bg-surface-variant)' }}>
            <strong>{s.title}</strong> - {s.duration_seconds}s
          </div>
        ))}
      </div>
    </div>
  );
};

export const SessionsScreen = () => {
  const { token } = useAuthStore();
  const [sessions, setSessions] = useState<Session[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    apiClient.get('/sessions', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSessions(res.data))
      .catch(console.error);
  }, [token]);

  return (
    <div>
      <h1 style={{ marginBottom: 40 }}>All Sessions</h1>
      {sessions.map(s => (
        <div key={s.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/sessions/${s.id}`)}>
          <h3>{s.title}</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{new Date(s.created_at).toLocaleString()} • {s.speaker_count} Speakers</p>
        </div>
      ))}
    </div>
  );
};

export const SessionDetailScreen = () => {
  const { id } = useParams();
  const { token } = useAuthStore();
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    apiClient.get(`/sessions/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setSession(res.data))
      .catch(console.error);
  }, [id, token]);

  if (!session) return <div>Loading...</div>;

  return (
    <div>
      <h1 style={{ marginBottom: 10 }}>{session.title}</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 40 }}>Duration: {session.duration_seconds}s</p>
      
      <div className="card">
        <h3 style={{ color: 'var(--primary)', marginBottom: 10 }}>Executive Summary</h3>
        <p>{session.summary_json?.executive_summary || "No summary available."}</p>
      </div>

      <div className="card">
        <h3 style={{ color: 'var(--primary)', marginBottom: 10 }}>Transcript</h3>
        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>Transcript text will appear here.</p>
      </div>
    </div>
  );
};

export const RecordingScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [wsClient, setWsClient] = useState<TalkTrackWebSocket | null>(null);

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      wsClient?.endStream();
      wsClient?.disconnect();
      setWsClient(null);
    } else {
      setIsRecording(true);
      // Setup WS and browser MediaRecorder here
      const client = new TalkTrackWebSocket("demo-session", "demo-token");
      client.connect();
      setWsClient(client);
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: 100 }}>
      <h1 style={{ marginBottom: 40 }}>Desktop Recording</h1>
      <button 
        className="btn" 
        style={{ backgroundColor: isRecording ? 'var(--error)' : 'var(--primary)', padding: '20px 40px', fontSize: 20 }}
        onClick={toggleRecording}
      >
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const AnalyticsScreen = () => {
  const data = [
    { name: 'Mon', minutes: 20 },
    { name: 'Tue', minutes: 45 },
    { name: 'Wed', minutes: 28 },
    { name: 'Thu', minutes: 80 },
    { name: 'Fri', minutes: 99 },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: 40, color: 'var(--primary)' }}>Analytics</h1>
      <h3 style={{ marginBottom: 20 }}>Speaker Time (Minutes)</h3>
      
      <div className="card" style={{ height: 400 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-surface-variant)', border: 'none', borderRadius: 8, color: 'var(--text-primary)' }}
            />
            <Bar dataKey="minutes" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
