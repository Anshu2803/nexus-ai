import React from 'react';
import './QuickGuide.css';

const QuickGuide = () => {
  const steps = [
    {
      id: 1,
      title: 'Define Intent',
      description: 'Use natural language to set parameters, goals, and constraints for the agent.'
    },
    {
      id: 2,
      title: 'Connect Knowledge',
      description: 'Securely attach enterprise documents and databases to the agents context window.'
    },
    {
      id: 3,
      title: 'Deploy to Edge',
      description: 'Instantly publish the agent as an API endpoint, webhook, or embeddable UI.'
    }
  ];

  return (
    <section className="section quick-guide">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Agentic Workflows Simplified</h2>
          <p className="section-description">
            From natural language prompt to production-ready autonomous agent in three steps.
          </p>
        </div>

        <div className="steps-container">
          <div className="steps-timeline"></div>
          {steps.map((step, index) => (
            <div key={step.id} className="step-item">
              <div className="step-number">{index + 1}</div>
              <div className="step-content glass-panel">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickGuide;
