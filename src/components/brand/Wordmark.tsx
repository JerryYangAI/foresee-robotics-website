import React from 'react';
import { cn } from '@/lib/utils';

interface WordmarkProps {
  className?: string;
  locale?: 'en' | 'zh';
}

export function Wordmark({ className, locale = 'en' }: WordmarkProps) {
  const hasColorClass = className?.includes('text-');
  
  return (
    <div className={cn('flex flex-col font-semibold leading-tight', className)}>
      {locale === 'en' ? (
        <>
          <div className="flex items-baseline gap-2">
            <span className={cn('text-base', !hasColorClass && 'text-white')}>Foresee Robotics</span>
            <span className={cn('text-sm', !hasColorClass && 'text-white')}>知来具身智能</span>
          </div>
          <span className={cn('text-xs', !hasColorClass && 'text-space-secondary')}>Embodied Intelligence</span>
        </>
      ) : (
        <>
          <div className="flex items-baseline gap-2">
            <span className={cn('text-base', !hasColorClass && 'text-white')}>知来具身智能</span>
            <span className={cn('text-sm', !hasColorClass && 'text-space-secondary')}>Foresee Robotics</span>
          </div>
          <span className={cn('text-xs', !hasColorClass && 'text-space-secondary')}>科技有限公司</span>
        </>
      )}
    </div>
  );
}
