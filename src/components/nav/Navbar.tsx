'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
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
    <nav className="sticky top-0 z-50 border-b border-industrial-border bg-industrial-lab-white/95 backdrop-blur-sm dark:border-industrial-border dark:bg-industrial-carbon/95">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="知来具身 Foresee Robotics Logo" 
              width={180} 
              height={60}
              className="h-10 w-auto dark:invert-0 invert"
            />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-mono text-[11px] tracking-widest uppercase px-4 py-2 transition-colors',
                  pathname === item.href
                    ? 'text-industrial-safety-orange'
                    : 'text-industrial-muted hover:text-industrial-carbon dark:hover:text-white'
                )}
              >
                <span className="text-industrial-border">[</span>
                {' '}{item.label}{' '}
                <span className="text-industrial-border">]</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <ThemeToggle />
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-9 items-center gap-1.5 border border-industrial-border px-3 font-mono text-[11px] tracking-widest uppercase text-industrial-muted transition-colors hover:border-industrial-safety-orange hover:text-industrial-safety-orange"
                aria-label="Change language"
              >
                <Globe size={14} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center border border-industrial-border transition-colors hover:border-industrial-safety-orange md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-industrial-border py-4 md:hidden">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block py-3 font-mono text-xs tracking-widest uppercase',
                  pathname === item.href
                    ? 'text-industrial-safety-orange'
                    : 'text-industrial-muted'
                )}
              >
                <span className="text-industrial-border">[</span>
                {' '}{item.label}{' '}
                <span className="text-industrial-border">]</span>
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2 border-t border-industrial-border pt-4">
              <ThemeToggle />
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-9 items-center gap-1.5 border border-industrial-border px-3 font-mono text-[11px] tracking-widest uppercase text-industrial-muted transition-colors hover:border-industrial-safety-orange hover:text-industrial-safety-orange"
                aria-label="Change language"
              >
                <Globe size={14} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
