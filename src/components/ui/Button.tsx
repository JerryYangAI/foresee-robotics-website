import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center text-sm font-medium rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-space-cold-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-space-cold-blue text-white hover:bg-[#0066DD] border-0',
        secondary: 'bg-[#1a1a1a] text-white hover:bg-[#222222] border border-white/[0.08] rounded-lg',
        outline: 'border border-white/[0.08] text-white hover:border-white/[0.2] hover:bg-white/[0.03] bg-transparent rounded-lg',
        ghost: 'hover:bg-white/[0.05] text-white bg-transparent rounded-lg',
        industrial: 'border border-white/[0.08] bg-transparent text-white hover:border-white/[0.2] hover:bg-white/[0.03] rounded-lg',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6 text-sm',
        lg: 'h-14 px-8 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
