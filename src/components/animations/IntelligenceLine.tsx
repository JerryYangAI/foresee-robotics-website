'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface IntelligenceLineProps {
  className?: string;
  animated?: boolean;
}

export function IntelligenceLine({ className, animated = true }: IntelligenceLineProps) {
  return (
    <svg
      viewBox="0 0 800 400"
      className={cn('w-full', className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#002B5B" />
          <stop offset="100%" stopColor="#FFA552" />
        </linearGradient>
      </defs>
      
      <motion.path
        d="M 50 350 Q 200 300, 350 250 T 650 100"
        stroke="url(#lineGradient)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={animated ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={animated ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <rect
          x="630"
          y="80"
          width="40"
          height="40"
          transform="rotate(-45 650 100)"
          stroke="#FFA552"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="650" cy="100" r="8" fill="#002B5B" />
      </motion.g>
      
      <motion.g
        initial={{ opacity: 0 }}
        animate={animated ? { opacity: 0.3 } : {}}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <circle cx="150" cy="325" r="4" fill="#BFC7CF" />
        <circle cx="300" cy="270" r="4" fill="#BFC7CF" />
        <circle cx="450" cy="200" r="4" fill="#BFC7CF" />
        <circle cx="550" cy="150" r="4" fill="#BFC7CF" />
      </motion.g>
    </svg>
  );
}
