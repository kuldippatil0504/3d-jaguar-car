'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Button from '@/app/components/ui/Button';
import ScrollIndicator from '@/app/components/ui/ScrollIndicator';

const HeroScene = dynamic(
  () => import('@/app/components/three/HeroScene'),
  { ssr: false }
);

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D Scene background */}
      <HeroScene />

      {/* Gradient overlays for text readability */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-background via-transparent to-background/60" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-background/40 via-transparent to-background/40" />

      {/* Content overlay */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="mb-4 inline-block text-xs tracking-[0.4em] uppercase text-accent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Introducing
          </motion.span>

          <h1 className="gradient-text mb-4 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            Jaguar F-Type
          </h1>

          <motion.p
            className="mx-auto mb-10 max-w-lg text-base text-muted md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            Engineering Performance. Designed for Elegance.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <Button variant="primary" size="lg" href="#experience">
              Explore Model
            </Button>
            <Button variant="secondary" size="lg" href="#specifications">
              View Specifications
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}
