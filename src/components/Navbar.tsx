import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MagneticText } from './ui/morphing-cursor';
import { cn } from '@/lib/utils';
import './Navbar.css'; // Keep existing styles, migrate later

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={cn("fixed top-0 left-0 w-full z-50 p-6 transition-all duration-500", scrolled ? "navbar-scrolled backdrop-blur-md border-b border-glass-border bg-glass-bg/80" : "bg-transparent")}>
      <div className="container mx-auto flex justify-between items-center">
        <div className="nav-logo">
          <Link to="/" className="flex items-center">
            <MagneticText text="NEXUS" hoverText="HOME" className="text-2xl md:text-3xl" />
            <span className="text-accent-gradient ml-2">.</span><MagneticText text="AI" hoverText="STORIES" className="ml-1" />
          </Link>
        </div>
        
        <div className="nav-links hidden md:flex gap-8">
          <Link to="/chapter-1" onClick={(e) => e.preventDefault() || scrollToSection('chapter1') } className="text-text-secondary hover:text-foreground font-medium transition-colors">Chapter 1</Link>
          <Link to="/chapter-2" className="text-text-secondary hover:text-foreground font-medium transition-colors">Chapter 2</Link>
          <Link to="/chapter-3" className="text-text-secondary hover:text-foreground font-medium transition-colors">Chapter 3</Link>
          <Link to="/epilogue" className="text-text-secondary hover:text-foreground font-medium transition-colors">Epilogue</Link>
        </div>
        
        <div className="nav-actions flex items-center gap-4">
          <button onClick={() => navigate('/login')} className="btn btn-secondary hidden lg:block px-6 py-2">Log In</button>
          <button onClick={() => navigate('/get-started')} className="btn btn-primary px-6 py-2">Get Started</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

