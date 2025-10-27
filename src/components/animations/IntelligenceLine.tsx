'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface IntelligenceLineProps {
  width?: number;
  height?: number;
  strokeWidth?: number;
  color?: string;
  animate?: boolean;
  className?: string;
}

export function IntelligenceLine({
  width = 400,
  height = 200,
  strokeWidth = 2,
  color,
  animate = true,
  className,
}: IntelligenceLineProps) {
  const maskId = React.useId();
  const startX = width * 0.1;
  const startY = height * 0.9;
  const endX = width * 0.9;
  const endY = height * 0.1;

  const strokeColor = color || 'var(--brand-amber)';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('overflow-visible', className)}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Intelligence line animation representing AI evolution"
    >
      <title>The Line of Intelligence</title>

      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width={width} height={height} fill="white" />
          <rect
            x={endX - 8}
            y={endY - 8}
            width="16"
            height="16"
            fill="black"
            transform={`rotate(45 ${endX} ${endY})`}
          />
        </mask>
      </defs>

      {/* Main line path */}
      <motion.line
        x1={startX}
        y1={startY}
        x2={endX}
        y2={endY}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : {}}
        animate={
          animate
            ? {
                pathLength: 1,
                opacity: [0, 1, 0.95, 1],
              }
            : {}
        }
        transition={{
          pathLength: { duration: 1.5, ease: 'easeIn' },
          opacity: { duration: 1.5, ease: 'easeIn' },
        }}
      />

      {/* Subtle pulsing glow effect */}
      {animate && (
        <motion.line
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
          stroke={strokeColor}
          strokeWidth={strokeWidth * 1.5}
          strokeLinecap="round"
          opacity={0.3}
          initial={{ pathLength: 0 }}
          animate={{
            pathLength: 1,
            opacity: [0, 0.3, 0.2, 0.3],
          }}
          transition={{
            pathLength: { duration: 1.5, ease: 'easeIn' },
            opacity: {
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            },
          }}
        />
      )}

      {/* Intelligence core node - circle with square mask */}
      <motion.g
        initial={animate ? { opacity: 0, scale: 0 } : {}}
        animate={
          animate
            ? {
                opacity: 1,
                scale: [0, 1.2, 1],
              }
            : {}
        }
        transition={{
          delay: 1.2,
          duration: 0.5,
          ease: 'easeOut',
        }}
      >
        {/* Outer square */}
        <rect
          x={endX - 10}
          y={endY - 10}
          width="20"
          height="20"
          stroke={strokeColor}
          strokeWidth={strokeWidth * 0.8}
          fill="none"
          transform={`rotate(45 ${endX} ${endY})`}
        />

        {/* Inner circle with mask */}
        <circle
          cx={endX}
          cy={endY}
          r="6"
          fill={strokeColor}
          mask={`url(#${maskId})`}
        />

        {/* Subtle pulse on the core */}
        {animate && (
          <motion.circle
            cx={endX}
            cy={endY}
            r="6"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.5}
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              delay: 1.7,
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
            }}
          />
        )}
      </motion.g>
    </svg>
  );
}
