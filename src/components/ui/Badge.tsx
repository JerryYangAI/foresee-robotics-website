import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 text-xs font-medium transition-all duration-300 rounded-full',
  {
    variants: {
      variant: {
        default: 'px-3 py-1 border border-white/[0.08] text-space-secondary',
        primary: 'px-3 py-1 border border-space-cold-blue/30 text-space-cold-blue bg-space-cold-blue/5',
        secondary: 'px-3 py-1 bg-[#1a1a1a] text-white',
        status: 'px-3 py-1 border border-green-500/30 text-green-500 bg-green-500/5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
        </span>
      )}
      {children}
    </div>
  );
}
