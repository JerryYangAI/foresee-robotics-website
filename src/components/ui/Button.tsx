import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-mono text-xs tracking-widest uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-industrial-safety-orange focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-industrial-safety-orange text-white hover:bg-orange-600 border-0',
        secondary: 'bg-industrial-carbon text-white hover:bg-industrial-carbon-light border-0',
        outline: 'border border-industrial-border text-industrial-carbon hover:border-industrial-safety-orange hover:text-industrial-safety-orange bg-transparent',
        ghost: 'hover:bg-industrial-border/20 text-industrial-carbon bg-transparent',
        industrial: 'border border-industrial-border bg-transparent text-industrial-carbon hover:bg-industrial-carbon hover:text-white',
      },
      size: {
        sm: 'h-9 px-4 text-[10px]',
        md: 'h-11 px-6 text-xs',
        lg: 'h-14 px-8 text-xs',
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
