import React from 'react';
import { cn } from '@/lib/utils';

interface WordmarkProps {
  className?: string;
  locale?: 'en' | 'zh';
}

export function Wordmark({ className, locale = 'en' }: WordmarkProps) {
  return (
    <div className={cn('flex flex-col font-semibold', className)}>
      {locale === 'en' ? (
        <>
          <span className="text-xl text-brand-blue dark:text-brand-amber">Foresee</span>
          <span className="text-xs text-gray-600 dark:text-gray-400">Embodied Intelligence</span>
        </>
      ) : (
        <>
          <span className="text-xl text-brand-blue dark:text-brand-amber">知来</span>
          <span className="text-xs text-gray-600 dark:text-gray-400">具身智能科技</span>
        </>
      )}
    </div>
  );
}
