import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleNetwork = ({ count = 200, maxDistance = 2.8 }) => {
  const groupRef = useRef();
  const pointsRef = useRef();
  
  // Initialize particles with starting positions and velocities
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
       // Random positions inside a bounding box
       pos[i * 3] = (Math.random() - 0.5) * 20;
       pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
       pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
       
       // Slow vector drift to represent fluid agent motion
       vel[i * 3] = (Math.random() - 0.5) * 0.015;
       vel[i * 3 + 1] = (Math.random() - 0.5) * 0.015;
       vel[i * 3 + 2] = (Math.random() - 0.5) * 0.015;
    }
    return [pos, vel];
  }, [count]);
  
  // Max possible line segments
  const maxLines = count * count;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineColors = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  
  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));
    return geo;
  }, [linePositions, lineColors]);

  useFrame((state) => {
    let vertexpos = 0;
    let colorpos = 0;
    
    // Update individual particle positions
    for (let i = 0; i < count; i++) {
      positions[i*3] += velocities[i*3];
      positions[i*3+1] += velocities[i*3+1];
      positions[i*3+2] += velocities[i*3+2];
      
      // Soft boundary bounce to keep structure evolving continuously in view
      for(let j=0; j<3; j++) {
        if(Math.abs(positions[i*3+j]) > 10) {
           velocities[i*3+j] *= -1;
        }
      }
    }
    
    if (pointsRef.current) {
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Dynamic distance checking to draw connections (forming the abstract structure)
    for (let i = 0; i < count; i++) {
       for (let j = i + 1; j < count; j++) {
          const dx = positions[i*3] - positions[j*3];
          const dy = positions[i*3+1] - positions[j*3+1];
          const dz = positions[i*3+2] - positions[j*3+2];
          const distSq = dx*dx + dy*dy + dz*dz;
          
          if (distSq < maxDistance * maxDistance) {
             const dist = Math.sqrt(distSq);
             // Alpha scales down as they get further apart
             const alpha = 1.0 - (dist / maxDistance);
             
             // Vertices
             linePositions[vertexpos++] = positions[i*3];
             linePositions[vertexpos++] = positions[i*3+1];
             linePositions[vertexpos++] = positions[i*3+2];
             
             linePositions[vertexpos++] = positions[j*3];
             linePositions[vertexpos++] = positions[j*3+1];
             linePositions[vertexpos++] = positions[j*3+2];
             
             // Dynamic Colors inspired by Stitch (electric blue: #256af4 with indigo highlights)
             // Base color map towards 37, 106, 244 
             const r = 0.15 * alpha;
             const g = 0.45 * alpha;
             const b = 0.95 * alpha;
             
             lineColors[colorpos++] = r;
             lineColors[colorpos++] = g;
             lineColors[colorpos++] = b;
             
             lineColors[colorpos++] = r;
             lineColors[colorpos++] = g;
             lineColors[colorpos++] = b;
          }
       }
    }
    
    // Update the line rendering dynamically
    if (groupRef.current) {
       lineGeometry.setDrawRange(0, vertexpos / 3);
       lineGeometry.attributes.position.needsUpdate = true;
       lineGeometry.attributes.color.needsUpdate = true;
       
       // Perform the cinematic camera/scene movement
       const t = state.clock.getElapsedTime();
       // Slow cinematic rotation globally
       groupRef.current.rotation.y = t * 0.03;
       
       // Interactive parallax shifting linked to pointer map
       const targetX = state.pointer.x * 0.15;
       const targetY = state.pointer.y * 0.15;
       
       // Use lerp for smooth interpolation of the parallax effect
       groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.05;
       groupRef.current.rotation.z += (targetX - groupRef.current.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Points ref={pointsRef} positions={positions}>
        {/* Soft glowing nodes mapped to neon blues/purples */}
        <PointMaterial 
          transparent 
          color="#8caef9" 
          size={0.06} 
          sizeAttenuation={true} 
          depthWrite={false} 
          blending={THREE.AdditiveBlending} 
        />
      </Points>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial 
          vertexColors 
          transparent 
          opacity={0.8} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false} 
        />
      </lineSegments>
    </group>
  );
}

const NetworkBackground = () => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, background: 'var(--bg-primary)' }}>
      {/* 
        The camera breathes automatically due to the depth configuration and 
        fog setup ensures we get the soft cinema depth of field feeling without heavy post-processing.
      */}
      <Canvas camera={{ position: [0, 0, 12], fov: 45 }}>
        <fog attach="fog" args={['#050814', 8, 20]} />
        <ParticleNetwork />
      </Canvas>
    </div>
  );
};

export default NetworkBackground;
