'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = false,
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${glow ? 'glow-border' : ''} ${className}`}
      whileHover={
        hover
          ? {
              y: -6,
              transition: { duration: 0.3, ease: 'easeOut' },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
