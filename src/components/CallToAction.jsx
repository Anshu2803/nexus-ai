import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CallToAction.css';

const CallToAction = () => {
  const navigate = useNavigate();

  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to build the future?</h2>
            <p className="cta-description">
              Join thousands of developers and start deploying autonomous AI agents today. 
              No credit card required to start building.
            </p>
            <div className="cta-actions">
              <button onClick={() => navigate('/get-started')} className="btn btn-primary cta-btn">Start Building for Free</button>
              <button onClick={() => navigate('/contact-sales')} className="btn btn-secondary cta-btn">Contact Sales</button>
            </div>
            <p className="cta-microcopy">Scale your product intelligence with Nexus AI.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
