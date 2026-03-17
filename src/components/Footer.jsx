import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="logo-text" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Nexus<span className="text-accent-gradient">.AI</span>
            </span>
            <p className="footer-brand-desc">
              The infrastructure layer for production-ready AI agents.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Platform</h4>
            <Link to="/logic-engine">Logic Engine</Link>
            <Link to="/vector-search">Vector Search</Link>
            <Link to="/agents">Agents</Link>
            <Link to="/enterprise">Enterprise</Link>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Resources</h4>
            <Link to="/docs">Documentation</Link>
            <Link to="/api-reference">API Reference</Link>
            <Link to="/community">Community</Link>
            <Link to="/blog">Blog</Link>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Company</h4>
            <Link to="/about">About</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/security">Security</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexus AI, Inc. All rights reserved.</p>
          <div className="footer-social">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
