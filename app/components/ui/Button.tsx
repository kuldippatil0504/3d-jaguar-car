'use client';

import { motion } from 'framer-motion';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}: ButtonProps) {
  const baseClasses =
    'relative inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer rounded-none';

  const sizeClasses = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-8 py-3.5 text-sm',
    lg: 'px-10 py-4 text-base',
  };

  const variantClasses = {
    primary:
      'bg-accent text-white border border-accent hover:bg-accent-light hover:shadow-[0_0_30px_var(--accent-glow)]',
    secondary:
      'bg-transparent text-foreground border border-border hover:border-accent hover:text-accent hover:shadow-[0_0_20px_var(--accent-glow)]',
    ghost:
      'bg-transparent text-muted hover:text-foreground border border-transparent hover:border-border',
  };

  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const inner = (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as object)}
    >
      {children}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
    </motion.button>
  );

  if (href) {
    return <a href={href}>{inner}</a>;
  }

  return inner;
}
