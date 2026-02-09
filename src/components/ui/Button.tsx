import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center font-mono text-xs tracking-widest uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-space-cold-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-space-cold-blue text-white hover:bg-[#0066DD] hover:shadow-[0_0_15px_rgba(0,122,255,0.3)] border-0',
        secondary: 'bg-[#0A0A0A] text-white hover:bg-[#151515] border-[0.5px] border-white/[0.125]',
        outline: 'border-[0.5px] border-white/[0.125] text-white hover:border-space-cold-blue hover:text-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)] bg-transparent',
        ghost: 'hover:bg-white/[0.03] text-white bg-transparent',
        industrial: 'border-[0.5px] border-white/[0.125] bg-transparent text-white hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]',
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
