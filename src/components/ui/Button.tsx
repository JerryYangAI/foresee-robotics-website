import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-brand-blue text-white hover:bg-brand-blue/90 dark:bg-brand-amber dark:text-brand-black dark:hover:bg-brand-amber/90',
        secondary: 'bg-brand-silver text-brand-black hover:bg-brand-silver/80',
        outline: 'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-amber dark:text-brand-amber dark:hover:bg-brand-amber dark:hover:text-brand-black',
        ghost: 'hover:bg-brand-blue/10 text-brand-blue dark:hover:bg-brand-amber/10 dark:text-brand-amber',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-6 text-base',
        lg: 'h-14 px-8 text-lg',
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
