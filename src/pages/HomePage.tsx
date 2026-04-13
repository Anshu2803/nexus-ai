import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { MagneticText } from '@/components/ui/morphing-cursor';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
<Hero />
      {/* MagneticText Demo */}
      <section className="min-h-screen bg-background flex flex-col items-center justify-center gap-16 p-8">
        <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase">Hover to interact</p>
        <div className="flex flex-col items-center gap-8">
          <MagneticText text="CREATE" hoverText="ELEVATE" />
          <MagneticText text="VISION" hoverText="DESIGN" />
        </div>
      </section>
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-transparent to-bg-secondary">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-center mb-16 text-foreground font-bold">
            The Nexus Chronicles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Link to="/chapter-1" className="group">
              <div className="glass-panel p-8 rounded-2xl h-64 flex flex-col justify-end bg-gradient-to-br hover:bg-accent/10 transition-all duration-500 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold mb-2">Chapter 1: Origins</h3>
                <p className="text-text-secondary">The birth of the first Nexus node...</p>
              </div>
            </Link>
            <Link to="/chapter-2" className="group">
              <div className="glass-panel p-8 rounded-2xl h-64 flex flex-col justify-end bg-gradient-to-br hover:bg-accent/10 transition-all duration-500 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold mb-2">Chapter 2: Awakening</h3>
                <p className="text-text-secondary">Consciousness emerges from the code...</p>
              </div>
            </Link>
            <Link to="/chapter-3" className="group">
              <div className="glass-panel p-8 rounded-2xl h-64 flex flex-col justify-end bg-gradient-to-br hover:bg-accent/10 transition-all duration-500 group-hover:-translate-y-4">
                <h3 className="text-2xl font-bold mb-2">Chapter 3: The Future</h3>
                <p className="text-text-secondary">A new era of intelligent systems...</p>
              </div>
            </Link>
          </div>
          <div className="text-center mt-20">
            <Link to="/epilogue" className="btn btn-primary text-lg px-12 py-4">Read Epilogue</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

