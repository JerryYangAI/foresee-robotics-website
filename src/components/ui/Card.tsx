import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  brackets?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'relative border border-white/[0.08] bg-[#1a1a1a] rounded-xl p-6',
        hover && 'transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardIndustrial({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative border border-white/[0.08] bg-[#1a1a1a] rounded-xl p-6 transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg',
        className
      )}
    >
      {children}
    </div>
  );
}
