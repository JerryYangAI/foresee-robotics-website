import React from 'react';
import { cn } from '@/lib/utils';

interface WordmarkProps {
  className?: string;
  locale?: 'en' | 'zh';
}

export function Wordmark({ className, locale = 'en' }: WordmarkProps) {
  return (
    <div className={cn('flex flex-col font-semibold leading-tight', className)}>
      {locale === 'en' ? (
        <>
          <div className="flex items-baseline gap-2">
            <span className="text-base text-brand-blue dark:text-brand-amber">Foresee Robotics</span>
            <span className="text-xs text-gray-500 dark:text-gray-500">知来具身智能</span>
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Embodied Intelligence</span>
        </>
      ) : (
        <>
          <div className="flex items-baseline gap-2">
            <span className="text-base text-brand-blue dark:text-brand-amber">知来具身智能</span>
            <span className="text-xs text-gray-500 dark:text-gray-500">Foresee Robotics</span>
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400">科技有限公司</span>
        </>
      )}
    </div>
  );
}
