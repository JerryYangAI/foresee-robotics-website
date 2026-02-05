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
        'flex h-9 w-9 items-center justify-center border border-industrial-border transition-all hover:border-industrial-safety-orange',
        className
      )}
      aria-label="Toggle theme"
      suppressHydrationWarning
    >
      {mounted && (
        <>
          {resolvedTheme === 'dark' ? (
            <Sun size={16} className="text-industrial-muted hover:text-industrial-safety-orange" />
          ) : (
            <Moon size={16} className="text-industrial-muted hover:text-industrial-safety-orange" />
          )}
        </>
      )}
    </button>
  );
}
