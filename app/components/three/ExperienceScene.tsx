'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  Environment,
  ContactShadows,
  OrbitControls,
  Html,
  useProgress,
} from '@react-three/drei';
import JaguarModel from './JaguarModel';
import { HOTSPOTS } from '@/app/lib/constants';
import type { Hotspot } from '@/app/lib/types';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs tracking-widest text-muted">
          {progress.toFixed(0)}%
        </span>
      </div>
    </Html>
  );
}

function HotspotMarker({
  hotspot,
  active,
  onClick,
}: {
  hotspot: Hotspot;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Html position={hotspot.position} distanceFactor={8} zIndexRange={[10, 0]}>
      <div className="relative cursor-pointer" onClick={onClick}>
        {/* Pulse ring */}
        <div className="absolute -inset-2 rounded-full border border-accent/40 animate-ping" />
        {/* Dot */}
        <div className="h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--accent-glow)]" />

        {/* Tooltip */}
        {active && (
          <div className="absolute left-5 top-1/2 -translate-y-1/2 min-w-[180px] glass rounded-lg p-3 pointer-events-none">
            <p className="text-xs font-semibold text-foreground mb-0.5">
              {hotspot.label}
            </p>
            <p className="text-[10px] text-muted leading-snug">
              {hotspot.description}
            </p>
          </div>
        )}
      </div>
    </Html>
  );
}

export default function ExperienceScene() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  return (
    <div className="relative h-[600px] w-full md:h-[700px]">
      <Canvas
        camera={{ position: [6, 3, 6], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={<Loader />}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <spotLight
            position={[10, 10, 5]}
            angle={0.25}
            penumbra={1}
            intensity={1.5}
            castShadow
          />
          <spotLight
            position={[-5, 8, -5]}
            angle={0.3}
            penumbra={1}
            intensity={0.8}
            color="#93c5fd"
          />
          <pointLight position={[0, 3, 0]} intensity={0.3} />

          {/* Car model - no auto-rotate here, user controls */}
          <JaguarModel scale={1} />

          {/* Interactive Hotspots */}
          {HOTSPOTS.map((hotspot) => (
            <HotspotMarker
              key={hotspot.id}
              hotspot={hotspot}
              active={activeHotspot === hotspot.id}
              onClick={() =>
                setActiveHotspot((prev) =>
                  prev === hotspot.id ? null : hotspot.id
                )
              }
            />
          ))}

          {/* Ground */}
          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.6}
            scale={14}
            blur={2}
            far={4}
          />

          {/* Environment */}
          <Environment preset="studio" />

          {/* Full user control */}
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={3}
            maxDistance={12}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={Math.PI / 6}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
