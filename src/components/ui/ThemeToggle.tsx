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
        'flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
        className
      )}
      aria-label="Toggle theme"
      suppressHydrationWarning
    >
      {mounted && (
        <>
          {resolvedTheme === 'dark' ? (
            <Sun size={18} className="text-gray-400 hover:text-brand-amber" />
          ) : (
            <Moon size={18} className="text-gray-600 hover:text-brand-blue" />
          )}
        </>
      )}
    </button>
  );
}
