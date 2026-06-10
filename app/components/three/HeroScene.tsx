'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Environment,
  ContactShadows,
  OrbitControls,
} from '@react-three/drei';
import JaguarModel from './JaguarModel';

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [6, 2.5, 6], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.3}
            penumbra={1}
            intensity={1.5}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <spotLight
            position={[-10, 5, -10]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            color="#60a5fa"
          />
          <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />

          {/* Car model — scaled down and pushed below center for hero overlay */}
          <JaguarModel
            autoRotate
            rotationSpeed={0.25}
            scale={0.7}
            position={[0, -0.3, 0]}
          />

          {/* Ground reflections */}
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.5}
            scale={12}
            blur={2.5}
            far={4}
          />

          {/* Environment map for reflections */}
          <Environment preset="city" />

          {/* Mouse interaction only — no zoom/pan */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2.2}
            minPolarAngle={Math.PI / 4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
