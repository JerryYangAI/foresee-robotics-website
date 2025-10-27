'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Wordmark } from '@/components/brand/Wordmark';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Container } from '@/components/ui/Container';
import { navItems } from '@/data/nav';
import { cn } from '@/lib/utils';
import { Menu, X, Globe } from 'lucide-react';

interface NavbarProps {
  locale?: 'en' | 'zh';
  onLocaleChange?: (locale: 'en' | 'zh') => void;
}

export function Navbar({ locale = 'en', onLocaleChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const items = navItems[locale];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-brand-black/80">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="Foresee Logo" 
              width={32} 
              height={32}
              className="h-8 w-auto"
            />
            <Wordmark locale={locale} />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-brand-blue dark:hover:text-brand-amber',
                  pathname === item.href
                    ? 'text-brand-blue dark:text-brand-amber'
                    : 'text-gray-600 dark:text-gray-400'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <ThemeToggle />
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-9 items-center gap-1.5 rounded-md px-3 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-brand-blue dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-brand-amber"
                aria-label="Change language"
              >
                <Globe size={16} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-gray-200 py-4 dark:border-gray-800 md:hidden">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block py-2 text-sm font-medium',
                  pathname === item.href
                    ? 'text-brand-blue dark:text-brand-amber'
                    : 'text-gray-600 dark:text-gray-400'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2 border-t border-gray-200 pt-4 dark:border-gray-800">
              <ThemeToggle />
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-9 items-center gap-1.5 rounded-md px-3 text-sm text-gray-600 transition-colors hover:bg-gray-100 hover:text-brand-blue dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-brand-amber"
                aria-label="Change language"
              >
                <Globe size={16} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
