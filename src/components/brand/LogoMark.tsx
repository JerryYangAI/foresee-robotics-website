import React from 'react';
import { cn } from '@/lib/utils';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export function LogoMark({ className, size = 40 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('', className)}
    >
      <path
        d="M5 35 L20 20 L28 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-brand-blue dark:text-brand-amber"
      />
      <rect
        x="26"
        y="10"
        width="8"
        height="8"
        transform="rotate(-45 30 14)"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        className="text-brand-blue dark:text-brand-amber"
      />
      <circle
        cx="30"
        cy="14"
        r="2"
        fill="currentColor"
        className="text-brand-amber dark:text-brand-blue"
      />
    </svg>
  );
}
