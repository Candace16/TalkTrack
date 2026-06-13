import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useAuthStore } from '@talktrack/shared';
import { LoginScreen, DashboardScreen, SessionsScreen, SessionDetailScreen, RecordingScreen, AnalyticsScreen } from './screens';

const SidebarLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="layout-container">
    <nav className="sidebar">
      <h1>TalkTrack</h1>
      <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Dashboard</NavLink>
      <NavLink to="/sessions" className={({isActive}) => isActive ? "active" : ""}>Sessions</NavLink>
      <NavLink to="/record" className={({isActive}) => isActive ? "active" : ""}>Record</NavLink>
      <NavLink to="/analytics" className={({isActive}) => isActive ? "active" : ""}>Analytics</NavLink>
    </nav>
    <main className="main-content">
      {children}
    </main>
  </div>
);

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {!isAuthenticated ? (
          <>
            <Route path="/login" element={<LoginScreen />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<SidebarLayout><DashboardScreen /></SidebarLayout>} />
            <Route path="/sessions" element={<SidebarLayout><SessionsScreen /></SidebarLayout>} />
            <Route path="/sessions/:id" element={<SidebarLayout><SessionDetailScreen /></SidebarLayout>} />
            <Route path="/record" element={<SidebarLayout><RecordingScreen /></SidebarLayout>} />
            <Route path="/analytics" element={<SidebarLayout><AnalyticsScreen /></SidebarLayout>} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
