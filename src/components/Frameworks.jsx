import React from 'react';
import './Frameworks.css';

const Frameworks = () => {
  const frameworks = [
    { id: 1, name: 'OpenAI GPT-4', type: 'LLM' },
    { id: 2, name: 'Anthropic Claude', type: 'LLM' },
    { id: 3, name: 'LangChain', type: 'Orchestration' },
    { id: 4, name: 'LlamaIndex', type: 'Data Framework' },
    { id: 5, name: 'Pinecone', type: 'Vector DB' },
    { id: 6, name: 'AutoGPT', type: 'Autonomous Agent' },
  ];

  return (
    <section id="frameworks" className="section frameworks-section">
      <div className="container">
        <div className="frameworks-layout">
          <div className="frameworks-text">
            <h2 className="section-title">Ecosystem Integration</h2>
            <p className="section-description" style={{ textAlign: 'left', marginLeft: 0 }}>
              Nexus AI seamlessly integrates with your existing tech stack. We natively support industry-leading models, orchestration frameworks, and vector databases out of the box.
            </p>
            <ul className="frameworks-list">
              <li>Plug-and-play architecture</li>
              <li>Universal API interface</li>
              <li>Enterprise-grade security controls</li>
            </ul>
          </div>
          
          <div className="frameworks-grid">
            {frameworks.map((fw) => (
              <div key={fw.id} className="framework-badge glass-panel glass-panel-hover">
                <span className="fw-type">{fw.type}</span>
                <span className="fw-name">{fw.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Frameworks;
