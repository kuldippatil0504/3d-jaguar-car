'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ExperienceScene = dynamic(
  () => import('@/app/components/three/ExperienceScene'),
  { ssr: false }
);

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-28 md:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-3 inline-block text-xs tracking-[0.3em] uppercase text-accent">
            Interactive
          </span>
          <h2 className="gradient-text text-3xl font-bold tracking-tight md:text-5xl">
            3D Experience
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Rotate, zoom, and explore every detail. Click the hotspots to
            discover more.
          </p>
        </motion.div>

        {/* 3D viewer container */}
        <motion.div
          className="relative rounded-2xl border border-border overflow-hidden bg-surface/30"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Controls hint */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 glass rounded-lg px-3 py-2">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-muted"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span className="text-[10px] tracking-widest uppercase text-muted">
              Drag to rotate · Scroll to zoom
            </span>
          </div>

          <ExperienceScene />
        </motion.div>
      </div>
    </section>
  );
}
