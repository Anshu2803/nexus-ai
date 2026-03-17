import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="container">
        <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(37, 106, 244, 0.15)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px var(--accent-glow)' }}>
             <span className="live-dot" style={{ margin: 0, width: '12px', height: '12px' }}></span>
          </div>
          
          <h1 className="text-accent-gradient" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
             Nexus OS Dashboard
          </h1>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
             Welcome to your secure backend environment. Your autonomous agents and vector databases are initializing on the edge.
          </p>
          
          <div className="hero-metrics" style={{ borderTop: 'none', paddingTop: 0, justifyContent: 'center', gap: '3rem', marginBottom: '3rem' }}>
            <div className="metric">
              <span className="metric-value text-gradient">Active</span>
              <span className="metric-label">System Status</span>
            </div>
            <div className="metric">
              <span className="metric-value">0ms</span>
              <span className="metric-label">Latency</span>
            </div>
            <div className="metric">
              <span className="metric-value">Secure</span>
              <span className="metric-label">Connection</span>
            </div>
          </div>
          
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
             &larr; Return to Landing Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
