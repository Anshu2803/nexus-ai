import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-text">Nexus<span className="text-accent-gradient">.AI</span></Link>
        </div>
        
        <div className="nav-links desktop-only">
          <Link to="/frameworks">Frameworks</Link>
          <Link to="/agents">Agents</Link>
          <Link to="/graph">Code Graph</Link>
          <Link to="/capabilities">Capabilities</Link>
          <Link to="/docs">Docs</Link>
        </div>
        
        <div className="nav-actions">
          <button onClick={() => navigate('/login')} className="btn btn-secondary desktop-only" style={{ marginRight: '1rem' }}>Log In</button>
          <button onClick={() => navigate('/get-started')} className="btn btn-primary">Get Started</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
