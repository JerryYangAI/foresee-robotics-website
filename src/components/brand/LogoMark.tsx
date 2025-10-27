'use client';

import React from 'react';
import { IntelligenceLine } from '@/components/animations/IntelligenceLine';
import { cn } from '@/lib/utils';

interface LogoMarkProps {
  className?: string;
  size?: number;
  showWordmark?: boolean;
  animate?: boolean;
}

export function LogoMark({
  className,
  size = 40,
  showWordmark = false,
  animate = false,
}: LogoMarkProps) {
  if (showWordmark) {
    return (
      <div
        className={cn('flex items-center gap-3', className)}
        role="img"
        aria-label="Foresee Embodied Intelligence logo"
      >
        <IntelligenceLine
          width={size}
          height={size}
          strokeWidth={2}
          animate={animate}
          className="flex-shrink-0"
        />
        <span
          className="font-bold uppercase tracking-wider text-brand-deep dark:text-brand-amber"
          style={{ fontSize: size * 0.4, letterSpacing: '0.15em' }}
        >
          FORESEE
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn('inline-block', className)}
      role="img"
      aria-label="Foresee logo mark"
    >
      <IntelligenceLine
        width={size}
        height={size}
        strokeWidth={2}
        animate={animate}
      />
    </div>
  );
}
