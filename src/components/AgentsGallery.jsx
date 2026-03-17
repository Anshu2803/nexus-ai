import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AgentsGallery.css';

const AgentsGallery = () => {
  const navigate = useNavigate();

  const agents = [
    {
      id: 'customer-support',
      name: 'Customer Support Logic',
      description: 'L1/L2 autonomous resolution with seamless human handoff protocols.',
      imageClass: 'bg-gradient-1'
    },
    {
      id: 'data-analyst',
      name: 'Financial Data Analyst',
      description: 'Real-time market synthesis, predictive modeling, and automated reporting.',
      imageClass: 'bg-gradient-2'
    },
    {
      id: 'code-reviewer',
      name: 'Security & Code Review',
      description: 'Continuous static analysis, vulnerability detection, and automated PR reviews.',
      imageClass: 'bg-gradient-3'
    }
  ];

  return (
    <section id="agents" className="section agents-gallery">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Pre-trained Agent Logic</h2>
          <p className="section-description">
            Deploy specialized intelligent agents tailored for enterprise verticals immediately out of the box.
          </p>
        </div>

        <div className="agents-grid">
          {agents.map((agent) => (
            <div key={agent.id} className="agent-card glass-panel">
              <div className={`agent-visual ${agent.imageClass}`}>
                {/* Abstract visual representation instead of an image */}
                <div className="abstract-shape"></div>
              </div>
              <div className="agent-info">
                <h3 className="agent-name">{agent.name}</h3>
                <p className="agent-desc">{agent.description}</p>
                <button onClick={() => navigate('/explore-model')} className="agent-link">Explore Model &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentsGallery;
