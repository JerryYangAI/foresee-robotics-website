'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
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
      const bjTime = new Date(now.getTime() + (8 * 60 * 60 * 1000) - (now.getTimezoneOffset() * 60 * 1000));
      const hours = String(bjTime.getUTCHours()).padStart(2, '0');
      const mins = String(bjTime.getUTCMinutes()).padStart(2, '0');
      const secs = String(bjTime.getUTCSeconds()).padStart(2, '0');
      setTime(`${hours}:${mins}:${secs}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-space-secondary">
        <span className="text-space-cold-blue">BJ</span>
        <span>--:--:--</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-space-secondary">
      <span className="text-space-cold-blue">BJ</span>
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
      <span className="text-space-secondary">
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
    <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#05070A]/80 backdrop-blur-[25px]">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="知来具身 Foresee Robotics Logo" 
              width={140} 
              height={48}
              className="h-8 w-auto"
              priority
            />
          </Link>

          <div className="hidden items-center gap-0.5 md:flex absolute left-1/2 -translate-x-1/2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 transition-all duration-300',
                  pathname === item.href
                    ? 'text-space-cold-blue'
                    : 'text-space-secondary hover:text-white'
                )}
              >
                <span className="text-white/20">[</span>
                {' '}{item.label}{' '}
                <span className="text-white/20">]</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <SystemClock />
              <div className="h-4 w-px bg-white/[0.08]"></div>
              <SystemStatus locale={locale} />
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <div className="h-4 w-px bg-white/[0.08] hidden lg:block"></div>
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-8 items-center gap-1.5 border-[0.5px] border-white/[0.125] px-2.5 font-mono text-[10px] tracking-widest uppercase text-space-secondary transition-all duration-300 hover:border-space-cold-blue hover:text-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
                aria-label="Change language"
              >
                <Globe size={12} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center border-[0.5px] border-white/[0.125] transition-all duration-300 hover:border-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/[0.08] py-4 md:hidden">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.08]">
              <SystemStatus locale={locale} />
              <div className="h-3 w-px bg-white/[0.08]"></div>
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
                    ? 'text-space-cold-blue'
                    : 'text-space-secondary'
                )}
              >
                <span className="text-white/20">[</span>
                {' '}{item.label}{' '}
                <span className="text-white/20">]</span>
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-4">
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-8 items-center gap-1.5 border-[0.5px] border-white/[0.125] px-2.5 font-mono text-[10px] tracking-widest uppercase text-space-secondary transition-all duration-300 hover:border-space-cold-blue hover:text-space-cold-blue"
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
