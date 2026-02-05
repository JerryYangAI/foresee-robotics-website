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

interface TechnicalDividerProps {
  className?: string;
  section?: string;
  label?: string;
}

export function TechnicalDivider({ className, section = '01', label }: TechnicalDividerProps) {
  return (
    <div className={cn('relative py-8', className)}>
      <div className="flex items-center gap-4">
        {/* Left crosshair */}
        <span className="font-mono text-industrial-muted text-sm opacity-40">+</span>
        
        {/* Left line */}
        <div className="h-px flex-1 bg-gradient-to-r from-industrial-border/50 to-industrial-border" />
        
        {/* Section label */}
        <div className="flex items-center gap-3 px-4">
          <span className="font-mono text-[10px] tracking-widest text-industrial-muted">
            // SECTION {section}
          </span>
          {label && (
            <>
              <span className="text-industrial-border">|</span>
              <span className="font-mono text-[10px] tracking-widest text-industrial-safety-orange uppercase">
                {label}
              </span>
            </>
          )}
        </div>
        
        {/* Right line */}
        <div className="h-px flex-1 bg-gradient-to-l from-industrial-border/50 to-industrial-border" />
        
        {/* Right crosshair */}
        <span className="font-mono text-industrial-muted text-sm opacity-40">+</span>
      </div>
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

export function CornerMarkers({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('relative', className)}>
      {/* Corner crosshairs */}
      <span className="absolute -top-3 -left-3 font-mono text-industrial-border text-xs">+</span>
      <span className="absolute -top-3 -right-3 font-mono text-industrial-border text-xs">+</span>
      <span className="absolute -bottom-3 -left-3 font-mono text-industrial-border text-xs">+</span>
      <span className="absolute -bottom-3 -right-3 font-mono text-industrial-border text-xs">+</span>
      {children}
    </div>
  );
}

export function BlueprintFrame({ className, children, label }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <div className={cn('relative p-6', className)}>
      {/* Corner L-brackets */}
      <div className="absolute top-0 left-0 w-6 h-6 border-l border-t border-industrial-border" />
      <div className="absolute top-0 right-0 w-6 h-6 border-r border-t border-industrial-border" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-l border-b border-industrial-border" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-r border-b border-industrial-border" />
      
      {/* Optional label */}
      {label && (
        <div className="absolute -top-2 left-8 px-2 bg-industrial-lab-white dark:bg-industrial-carbon">
          <span className="font-mono text-[9px] tracking-widest text-industrial-muted uppercase">
            {label}
          </span>
        </div>
      )}
      
      {children}
    </div>
  );
}
