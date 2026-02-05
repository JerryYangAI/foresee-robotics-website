'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CrosshairDividerProps {
  className?: string;
  animate?: boolean;
}

export function CrosshairDivider({ className, animate = true }: CrosshairDividerProps) {
  return (
    <div className={cn('relative flex items-center justify-center py-12', className)}>
      <div className="absolute left-0 right-0 h-px bg-industrial-border" />
      <span 
        className={cn(
          'relative z-10 flex items-center justify-center',
          'w-8 h-8 bg-industrial-lab-white dark:bg-industrial-carbon',
          'font-mono text-industrial-muted text-lg',
          animate && 'animate-crosshair-pulse'
        )}
      >
        +
      </span>
    </div>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={cn('relative py-8', className)}>
      <div className="flex items-center justify-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-industrial-border" />
        <span className="font-mono text-[10px] tracking-widest text-industrial-muted">///</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-industrial-border" />
      </div>
    </div>
  );
}
