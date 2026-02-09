'use client';

import React from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={cn(
        'flex h-9 w-9 items-center justify-center border-[0.5px] border-white/[0.125] transition-all duration-300 hover:border-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]',
        className
      )}
      aria-label="Toggle theme"
      suppressHydrationWarning
    >
      {mounted && (
        <>
          {resolvedTheme === 'dark' ? (
            <Sun size={16} className="text-space-secondary hover:text-space-cold-blue" />
          ) : (
            <Moon size={16} className="text-space-secondary hover:text-space-cold-blue" />
          )}
        </>
      )}
    </button>
  );
}
