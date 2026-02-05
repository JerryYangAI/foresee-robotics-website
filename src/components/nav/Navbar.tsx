'use client';

import React, { useState, useEffect } from 'react';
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

function SystemClock() {
  const [time, setTime] = useState<string>('--:--:--');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const utc = now.toISOString().slice(11, 19);
      setTime(utc);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-industrial-muted">
        <span className="text-industrial-border">UTC</span>
        <span>--:--:--</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-industrial-muted">
      <span className="text-industrial-border">UTC</span>
      <span className="tabular-nums">{time}</span>
    </div>
  );
}

function SystemStatus({ locale }: { locale: 'en' | 'zh' }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
      </span>
      <span className="text-industrial-muted">
        {locale === 'zh' ? '系统在线' : 'SYSTEM ONLINE'}
      </span>
    </div>
  );
}

export function Navbar({ locale = 'en', onLocaleChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const items = navItems[locale];

  return (
    <nav className="sticky top-0 z-50 border-y border-industrial-border bg-industrial-lab-white/80 backdrop-blur-md dark:border-industrial-border-dark dark:bg-industrial-carbon/80">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="知来具身 Foresee Robotics Logo" 
              width={140} 
              height={48}
              className="h-8 w-auto dark:invert-0 invert"
              priority
            />
          </Link>

          <div className="hidden items-center gap-0.5 md:flex absolute left-1/2 -translate-x-1/2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 transition-colors',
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

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <SystemClock />
              <div className="h-4 w-px bg-industrial-border"></div>
              <SystemStatus locale={locale} />
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <div className="h-4 w-px bg-industrial-border hidden lg:block"></div>
              <ThemeToggle />
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-8 items-center gap-1.5 border border-industrial-border px-2.5 font-mono text-[10px] tracking-widest uppercase text-industrial-muted transition-colors hover:border-industrial-safety-orange hover:text-industrial-safety-orange"
                aria-label="Change language"
              >
                <Globe size={12} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center border border-industrial-border transition-colors hover:border-industrial-safety-orange md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-industrial-border py-4 md:hidden">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-industrial-border">
              <SystemStatus locale={locale} />
              <div className="h-3 w-px bg-industrial-border"></div>
              <SystemClock />
            </div>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block py-2.5 font-mono text-[11px] tracking-widest uppercase',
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
                className="flex h-8 items-center gap-1.5 border border-industrial-border px-2.5 font-mono text-[10px] tracking-widest uppercase text-industrial-muted transition-colors hover:border-industrial-safety-orange hover:text-industrial-safety-orange"
                aria-label="Change language"
              >
                <Globe size={12} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
