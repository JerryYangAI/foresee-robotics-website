import React from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

export function Container({ children, className, as: Component = 'div', style }: ContainerProps) {
  return (
    <Component className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', className)} style={style}>
      {children}
    </Component>
  );
}
