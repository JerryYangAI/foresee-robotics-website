import React from 'react';
import { cn } from '@/lib/utils';

interface WordmarkProps {
  className?: string;
  locale?: 'en' | 'zh';
}

export function Wordmark({ className, locale = 'en' }: WordmarkProps) {
  // Check if explicit color class is provided (e.g., text-white from Footer)
  const hasColorClass = className?.includes('text-');
  
  return (
    <div className={cn('flex flex-col font-semibold leading-tight', className)}>
      {locale === 'en' ? (
        <>
          <div className="flex items-baseline gap-2">
            <span className={cn('text-base', !hasColorClass && 'text-brand-deep dark:text-white')}>Foresee Robotics</span>
            <span className={cn('text-sm', !hasColorClass && 'text-brand-deep dark:text-white')}>知来具身智能</span>
          </div>
          <span className={cn('text-xs', !hasColorClass && 'text-gray-600 dark:text-gray-300')}>Embodied Intelligence</span>
        </>
      ) : (
        <>
          <div className="flex items-baseline gap-2">
            <span className={cn('text-base', !hasColorClass && 'text-brand-deep dark:text-white')}>知来具身智能</span>
            <span className={cn('text-sm', !hasColorClass && 'text-gray-600 dark:text-gray-300')}>Foresee Robotics</span>
          </div>
          <span className={cn('text-xs', !hasColorClass && 'text-gray-600 dark:text-gray-300')}>科技有限公司</span>
        </>
      )}
    </div>
  );
}
