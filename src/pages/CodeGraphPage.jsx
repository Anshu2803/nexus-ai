import React, { useMemo, useState, useCallback } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import graphData from '../data/graph.json';
import './CodeGraphPage.css';

const CodeGraphPage = () => {
  const [selectedNode, setSelectedNode] = useState(null);

  const data = useMemo(() => {
    // Map nodes to the format expected by react-force-graph-3d
    const nodes = graphData.nodes.map(node => ({
      id: node.qualified_name,
      name: node.name,
      kind: node.kind,
      file_path: node.file_path,
      language: node.language,
      // Lava Orange for Files (#FF5F33), Electric Blue for Functions (#256af4)
      color: node.kind === 'File' ? '#FF5F33' : '#256af4',
      size: node.kind === 'File' ? 6 : 3
    }));

    // Map edges to links
    const links = graphData.edges.map(edge => ({
      source: edge.source,
      target: edge.target,
      kind: edge.kind
    }));

    return { nodes, links };
  }, []);

  const handleNodeClick = useCallback(node => {
    setSelectedNode(node);
  }, []);

  return (
    <div className="graph-page-container">
      <header className="graph-header">
        <h1 className="text-gradient">3D Codebase <span className="text-accent-gradient">Intelligence</span></h1>
        <p className="text-secondary">Interactive structural analysis of Nexus AI architecture</p>
      </header>

      <div className="graph-wrapper">
        <ForceGraph3D
          graphData={data}
          nodeLabel={node => `${node.kind}: ${node.name}`}
          nodeColor={node => node.color}
          nodeVal={node => node.size || 1}
          nodeRelSize={4}
          linkColor={() => 'rgba(255, 255, 255, 0.15)'}
          linkWidth={1}
          backgroundColor="#050814"
          onNodeClick={handleNodeClick}
          showNavInfo={true}
          nodeResolution={20}
          enableHighPrecision={true}
        />

        {selectedNode && (
          <div className="node-detail-panel glass-panel animate-fade-in">
            <button className="close-btn" onClick={() => setSelectedNode(null)}>×</button>
            <div className="panel-header">
              <span className={`kind-badge ${selectedNode.kind.toLowerCase()}`}>{selectedNode.kind}</span>
              <h3>{selectedNode.name}</h3>
            </div>
            <div className="panel-body">
              <div className="detail-item">
                <span className="label">Path</span>
                <span className="value">{selectedNode.file_path}</span>
              </div>
              <div className="detail-item">
                <span className="label">Language</span>
                <span className="value">{selectedNode.language}</span>
              </div>
              <div className="detail-item">
                <span className="label">ID</span>
                <span className="value">{selectedNode.id}</span>
              </div>
            </div>
            <div className="panel-footer">
              <button className="btn btn-primary" onClick={() => alert(`Opening ${selectedNode.name}...`)}>
                View Logic
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="graph-legend glass-panel">
        <div className="legend-item">
          <span className="dot file"></span> <span>File</span>
        </div>
        <div className="legend-item">
          <span className="dot function"></span> <span>Function</span>
        </div>
      </div>
    </div>
  );
};

export default CodeGraphPage;
