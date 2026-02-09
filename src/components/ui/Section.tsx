import React from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  noPadding?: boolean;
}

export function Section({ children, className, containerClassName, id, noPadding = false }: SectionProps) {
  return (
    <section id={id} className={cn('relative', !noPadding && 'py-20 md:py-28', className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
