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
      <div className="absolute left-0 right-0 h-px bg-white/[0.125]" />
      <span 
        className={cn(
          'relative z-10 flex items-center justify-center',
          'w-8 h-8',
          'font-mono text-space-secondary text-lg',
          animate && 'animate-crosshair-pulse'
        )}
        style={{ background: '#05070A' }}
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
        <span className="font-mono text-space-secondary text-sm opacity-40">+</span>
        
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-white/[0.125]" />
        
        <div className="flex items-center gap-3 px-4">
          <span className="font-mono text-[10px] tracking-widest text-space-secondary">
            // SECTION {section}
          </span>
          {label && (
            <>
              <span className="text-white/20">|</span>
              <span className="font-mono text-[10px] tracking-widest text-space-cold-blue uppercase">
                {label}
              </span>
            </>
          )}
        </div>
        
        <div className="h-px flex-1 bg-gradient-to-l from-white/[0.06] to-white/[0.125]" />
        
        <span className="font-mono text-space-secondary text-sm opacity-40">+</span>
      </div>
    </div>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={cn('relative py-8', className)}>
      <div className="flex items-center justify-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/[0.125]" />
        <span className="font-mono text-[10px] tracking-widest text-space-secondary">///</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/[0.125]" />
      </div>
    </div>
  );
}

export function CornerMarkers({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('relative', className)}>
      <span className="absolute -top-3 -left-3 font-mono text-white/10 text-xs">+</span>
      <span className="absolute -top-3 -right-3 font-mono text-white/10 text-xs">+</span>
      <span className="absolute -bottom-3 -left-3 font-mono text-white/10 text-xs">+</span>
      <span className="absolute -bottom-3 -right-3 font-mono text-white/10 text-xs">+</span>
      {children}
    </div>
  );
}

export function BlueprintFrame({ className, children, label }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <div className={cn('relative p-6', className)}>
      <div className="absolute top-0 left-0 w-6 h-6 border-l-[0.5px] border-t-[0.5px] border-white/[0.125]" />
      <div className="absolute top-0 right-0 w-6 h-6 border-r-[0.5px] border-t-[0.5px] border-white/[0.125]" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-l-[0.5px] border-b-[0.5px] border-white/[0.125]" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-r-[0.5px] border-b-[0.5px] border-white/[0.125]" />
      
      {label && (
        <div className="absolute -top-2 left-8 px-2" style={{ background: '#05070A' }}>
          <span className="font-mono text-[9px] tracking-widest text-space-secondary uppercase">
            {label}
          </span>
        </div>
      )}
      
      {children}
    </div>
  );
}
