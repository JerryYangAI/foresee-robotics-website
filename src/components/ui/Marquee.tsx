'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  speed?: 'slow' | 'normal' | 'fast';
  pauseOnHover?: boolean;
}

export function Marquee({ children, className, speed = 'normal', pauseOnHover = true }: MarqueeProps) {
  const speedMap = {
    slow: '60s',
    normal: '40s',
    fast: '20s',
  };

  return (
    <div className={cn('overflow-hidden', className)}>
      <div
        className={cn('flex gap-4', pauseOnHover && 'hover:[animation-play-state:paused]')}
        style={{
          animation: `marquee ${speedMap[speed]} linear infinite`,
        }}
      >
        {children}
        {children}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
