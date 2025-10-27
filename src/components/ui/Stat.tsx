import React from 'react';
import { cn } from '@/lib/utils';

interface StatProps {
  value: string;
  label: string;
  description?: string;
  className?: string;
}

export function Stat({ value, label, description, className }: StatProps) {
  return (
    <div className={cn('text-center', className)}>
      <div className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
        {value}
      </div>
      <div className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
        {label}
      </div>
      {description && (
        <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">{description}</div>
      )}
    </div>
  );
}
