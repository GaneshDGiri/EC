import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';

const Background3D = () => {
  return (
    // 'fixed inset-0' pins it to all 4 corners of the screen. 'z-[-1]' pushes it behind.
    <div className="fixed inset-0 w-full h-full z-[-1] pointer-events-none bg-slate-50 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#ec4899" />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere visible args={[1, 100, 200]} scale={2.5}>
            <MeshDistortMaterial color="#4f46e5" attach="material" distort={0.4} speed={1.5} roughness={0.2} metalness={0.8} />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
};

export default Background3D;