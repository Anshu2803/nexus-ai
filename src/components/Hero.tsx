import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MagneticText } from './ui/morphing-cursor';
import NetworkBackground from './NetworkBackground';
import './Hero.css';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <NetworkBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary z-10"></div>
      </div>

      <div className="container relative z-20 text-center px-4">
        <div className="glass-panel inline-flex items-center px-6 py-3 mb-8 rounded-full border border-accent/30">
          <span className="w-3 h-3 bg-emerald-400 rounded-full mr-3 animate-pulse shadow-lg shadow-emerald-500/50"></span>
          <span className="text-sm font-medium text-text-secondary">Live Story Experience</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-tight">
          The <MagneticText text="NEXUS" hoverText="CHRONICLES" className="inline-block" />
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-highlight-indigo">Awakening</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
          A sci-fi journey into the birth of autonomous intelligence. 
          Interactive storytelling powered by tomorrow's technology.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 items-center">
          <Link to="/chapter-1" className="btn btn-primary text-lg px-12 py-4 shadow-2xl shadow-accent/25 hover:shadow-accent/50 w-full sm:w-auto">Begin Journey</Link>
          <button onClick={() => navigate('/get-started')} className="btn btn-secondary text-lg px-12 py-4 w-full sm:w-auto">Explore Nexus</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

