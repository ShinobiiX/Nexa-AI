import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Generates random points in a sphere
function randomPointsInSphere(numPoints, radius) {
  const points = new Float32Array(numPoints * 3);
  for (let i = 0; i < numPoints; i++) {
    const r = radius * Math.cbrt(Math.random());
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

const AnimatedScene = () => {
  const meshRef = useRef();
  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.rotation.x += delta * 0.05;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  const particles = useMemo(() => randomPointsInSphere(5000, 6), []);

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[2, 2, 5]} />
      
      {/* Central glowing shape */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.3, 0]} />
        <meshStandardMaterial 
          color="#011af7" 
          emissive="#011af7" 
          emissiveIntensity={2}
          wireframe={true} 
        />
      </mesh>

      {/* Surrounding particles */}
      <Points ref={pointsRef} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#011af7"
          size={0.01}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </>
  );
};

const HeroScene = () => {
  return (
    <div className="canvas-wrapper">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <AnimatedScene />
      </Canvas>
    </div>
  );
};

export default HeroScene;