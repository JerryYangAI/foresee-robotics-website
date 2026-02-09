'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CrosshairDividerProps {
  className?: string;
  animate?: boolean;
}

export function CrosshairDivider({ className }: CrosshairDividerProps) {
  return (
    <div className={cn('relative flex items-center justify-center py-8', className)}>
      <div className="absolute left-0 right-0 h-px bg-white/[0.08]" />
    </div>
  );
}

interface TechnicalDividerProps {
  className?: string;
  section?: string;
  label?: string;
}

export function TechnicalDivider({ className }: TechnicalDividerProps) {
  return (
    <div className={cn('relative py-6', className)}>
      <div className="h-px w-full bg-white/[0.08]" />
    </div>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={cn('relative py-6', className)}>
      <div className="h-px w-full bg-white/[0.08]" />
    </div>
  );
}

export function CornerMarkers({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('relative', className)}>
      {children}
    </div>
  );
}

export function BlueprintFrame({ className, children }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <div className={cn('relative p-6 rounded-xl border border-white/[0.08]', className)}>
      {children}
    </div>
  );
}
