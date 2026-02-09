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
    <section id={id} className={cn('relative', className)} style={!noPadding ? { paddingTop: '150px', paddingBottom: '150px' } : undefined}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
