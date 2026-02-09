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
        'relative border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-6',
        hover && 'transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]',
        className
      )}
    >
      {brackets && (
        <>
          <div className="absolute top-0 left-0 w-4 h-4 border-l-[0.5px] border-t-[0.5px] border-space-cold-blue" />
          <div className="absolute top-0 right-0 w-4 h-4 border-r-[0.5px] border-t-[0.5px] border-space-cold-blue" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-l-[0.5px] border-b-[0.5px] border-space-cold-blue" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-r-[0.5px] border-b-[0.5px] border-space-cold-blue" />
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
        'relative border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-6 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]',
        className
      )}
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-l-[0.5px] border-t-[0.5px] border-space-cold-blue" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-r-[0.5px] border-b-[0.5px] border-space-cold-blue" />
      {children}
    </div>
  );
}
