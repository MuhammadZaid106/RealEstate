'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = '',
  hoverEffect = false,
  onClick,
}: GlassCardProps) {
  const CardComponent = onClick ? motion.button : motion.div;

  const hoverProps = hoverEffect
    ? {
        whileHover: { y: -6, scale: 1.01 },
        transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <CardComponent
      onClick={onClick}
      className={`glass-card rounded-3xl p-6 text-left relative overflow-hidden transition-shadow duration-300 ${
        onClick ? 'cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-primary/20' : ''
      } ${className}`}
      {...hoverProps}
    >
      {/* Dynamic ambient highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none" />
      {children}
    </CardComponent>
  );
}
