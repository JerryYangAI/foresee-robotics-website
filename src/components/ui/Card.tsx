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
        'relative border border-industrial-border bg-white p-6 dark:border-industrial-border dark:bg-industrial-carbon',
        hover && 'transition-all hover:border-industrial-safety-orange hover:shadow-industrial-hover',
        className
      )}
    >
      {brackets && (
        <>
          <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-industrial-safety-orange" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-industrial-safety-orange" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-industrial-safety-orange" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-industrial-safety-orange" />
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
        'relative border border-industrial-border bg-white p-6 transition-all hover:border-industrial-safety-orange hover:shadow-industrial-hover',
        className
      )}
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-industrial-safety-orange" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-industrial-safety-orange" />
      {children}
    </div>
  );
}
