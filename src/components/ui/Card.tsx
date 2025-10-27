import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-brand-black/50',
        hover && 'transition-all hover:border-brand-blue hover:shadow-lg dark:hover:border-brand-amber',
        className
      )}
    >
      {children}
    </div>
  );
}
