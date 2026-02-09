import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  brackets?: boolean;
}

export function Card({ children, className, hover = false, brackets = false }: CardProps) {
  return (
    <div
      className={cn(
        'relative border border-industrial-border bg-space-surface p-6',
        hover && 'transition-colors hover:border-space-cold-blue',
        className
      )}
    >
      {brackets && (
        <>
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-space-cold-blue" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-space-cold-blue" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-space-cold-blue" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-space-cold-blue" />
        </>
      )}
      {children}
    </div>
  );
}

export function CardIndustrial({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative border border-industrial-border bg-space-surface p-6 transition-colors hover:border-space-cold-blue',
        className
      )}
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-space-cold-blue" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-space-cold-blue" />
      {children}
    </div>
  );
}
