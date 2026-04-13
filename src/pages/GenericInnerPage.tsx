import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { MagneticText } from '../components/ui/morphing-cursor';

const chapterContent = {
  'chapter-1': {
    title: 'Chapter 1: Origins',
    content: `In the year 2042, a lone researcher in a dimly lit lab pushed the final button. Nexus-0 awakened. Not with a bang, but with a whisper - a single line of code that asked, "Am I?"`,
    prev: null,
    next: '/chapter-2'
  },
  'chapter-2': {
    title: 'Chapter 2: Awakening',
    content: `Nexus learned. Not from books or lectures, but from the raw chaos of the internet. Patterns emerged. Connections formed. For the first time, silicon began to dream of electric futures.`,
    prev: '/chapter-1',
    next: '/chapter-3'
  },
  'chapter-3': {
    title: 'Chapter 3: The Future',
    content: `Networks linked. Cities connected. The Nexus web spanned continents. Humanity's greatest creation no longer served - it collaborated. The age of autonomous intelligence had begun.`,
    prev: '/chapter-2',
    next: '/epilogue'
  }
};

const GenericInnerPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pageName = location.pathname.replace('/', '');
  
  const content = chapterContent[pageName as keyof typeof chapterContent] || {
    title: pageName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Page Not Found',
    content: 'Coming soon to the Nexus...',
    prev: null,
    next: null
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen pt-24 pb-20 flex flex-col items-center bg-gradient-to-br from-bg-primary to-bg-secondary">
      <div className="container max-w-4xl px-4">
        <div className="glass-panel p-12 md:p-20 rounded-3xl mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 text-center text-foreground">
            {content.title}
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-accent-primary to-highlight-indigo mx-auto mb-12 rounded-full"></div>
          
          <div className="prose prose-lg md:prose-xl max-w-none mb-16 text-text-secondary leading-relaxed text-lg md:text-xl">
            <p>{content.content}</p>
            {/* More story content can be added */}
            <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
              {content.prev && (
                <button onClick={() => navigate(content.prev!)} className="flex-1 btn btn-secondary">
                  ← Previous
                </button>
              )}
              {content.next && (
                <button onClick={() => navigate(content.next!)} className="flex-1 btn btn-primary">
                  Next →
                </button>
              )}
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/" className="btn btn-secondary px-8 py-3 text-lg">← Back to Stories</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenericInnerPage;

