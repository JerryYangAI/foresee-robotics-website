import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'px-2 py-1 border-[0.5px] border-white/[0.125] text-space-secondary',
        primary: 'px-2 py-1 border-[0.5px] border-space-cold-blue text-space-cold-blue',
        secondary: 'px-2 py-1 bg-[rgba(10,10,10,0.7)] text-white',
        status: 'px-2 py-1 border-[0.5px] border-green-500/30 text-green-500',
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
