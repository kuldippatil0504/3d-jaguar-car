'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/app/components/ui/GlassCard';
import AnimatedCounter from '@/app/components/ui/AnimatedCounter';
import { SPECIFICATIONS } from '@/app/lib/constants';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function SpecsSection() {
  return (
    <section id="specifications" className="relative py-28 md:py-36">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-3 inline-block text-xs tracking-[0.3em] uppercase text-accent">
            Performance
          </span>
          <h2 className="gradient-text text-3xl font-bold tracking-tight md:text-5xl">
            Built for Exhilaration
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Numbers that define a legend.
          </p>
        </motion.div>

        {/* Spec cards */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {SPECIFICATIONS.map((spec) => (
            <motion.div key={spec.id} variants={cardVariants}>
              <GlassCard
                className="text-center py-10 glow-border"
                glow
              >
                <div className="mb-2">
                  <AnimatedCounter
                    value={spec.value}
                    decimals={spec.decimals ?? 0}
                    prefix={spec.prefix}
                    className="text-4xl md:text-5xl font-bold text-foreground"
                  />
                  <span className="ml-1 text-lg text-accent font-medium">
                    {spec.unit}
                  </span>
                </div>
                <p className="text-sm tracking-wide uppercase text-muted">
                  {spec.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom detail row */}
        <motion.div
          className="mt-16 grid gap-8 md:grid-cols-3 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div>
            <p className="text-sm font-semibold text-foreground">Drivetrain</p>
            <p className="text-xs text-muted mt-1">All-Wheel Drive</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Transmission</p>
            <p className="text-xs text-muted mt-1">8-Speed Quickshift</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Engine</p>
            <p className="text-xs text-muted mt-1">5.0L Supercharged V8</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
