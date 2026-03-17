import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NetworkBackground from './NetworkBackground';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-video-container">
        <NetworkBackground />
        <div className="hero-overlay"></div>
        <div className="hero-gradient-bottom"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-badge animate-fade-in glass-panel">
          <span className="live-dot"></span>
          Nexus AI OS is now live. <Link to="/release-notes">Read the release notes &rarr;</Link>
        </div>
        
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Autonomous intelligence,<br />
          <span className="text-gradient">engineered for scale.</span>
        </h1>
        
        <p className="hero-description animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Build, deploy, and manage production-ready AI agents in minutes. 
          The infrastructure layer for the next generation of software.
        </p>
        
        <div className="hero-cta animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <button onClick={() => navigate('/get-started')} className="btn btn-primary hero-btn">Start Building</button>
          <button onClick={() => navigate('/docs')} className="btn btn-secondary hero-btn">Explore Documentation</button>
        </div>
        
        <div className="hero-metrics animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="metric">
            <span className="metric-value">99.99%</span>
            <span className="metric-label">Uptime SLA</span>
          </div>
          <div className="metric">
            <span className="metric-value">&lt;50ms</span>
            <span className="metric-label">Agent Inference</span>
          </div>
          <div className="metric">
            <span className="metric-value">Zero</span>
            <span className="metric-label">Infrastructure Setup</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
