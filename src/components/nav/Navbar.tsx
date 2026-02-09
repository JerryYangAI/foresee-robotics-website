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
      const bjTimeStr = now.toLocaleString('en-GB', { timeZone: 'Asia/Shanghai', hour12: false });
      const timePart = bjTimeStr.split(', ')[1] || bjTimeStr.split(' ')[1] || '00:00:00';
      const parts = timePart.trim().split(':');
      const hours = (parts[0] || '00').padStart(2, '0');
      const mins = (parts[1] || '00').padStart(2, '0');
      const secs = (parts[2] || '00').padStart(2, '0');
      setTime(`${hours}:${mins}:${secs}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="text-xs text-space-secondary tabular-nums">
        --:--:--
      </div>
    );
  }

  return (
    <div className="text-xs text-space-secondary tabular-nums">
      {time}
    </div>
  );
}

export function Navbar({ locale = 'en', onLocaleChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const items = navItems[locale];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#111111]/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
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

          <div className="hidden items-center gap-1 md:flex absolute left-1/2 -translate-x-1/2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200',
                  pathname === item.href
                    ? 'text-white bg-white/[0.06]'
                    : 'text-space-secondary hover:text-white hover:bg-white/[0.04]'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 lg:flex">
              <SystemClock />
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <div className="h-4 w-px bg-white/[0.08] hidden lg:block"></div>
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 text-xs font-medium text-space-secondary transition-all duration-200 hover:border-white/[0.15] hover:text-white hover:bg-white/[0.04]"
                aria-label="Change language"
              >
                <Globe size={14} />
                <span>{locale === 'en' ? '中文' : 'EN'}</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] transition-all duration-200 hover:border-white/[0.15] hover:bg-white/[0.04] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/[0.06] py-4 md:hidden">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.06]">
              <SystemClock />
            </div>
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block py-2.5 text-sm font-medium rounded-lg px-3 transition-all duration-200',
                  pathname === item.href
                    ? 'text-white bg-white/[0.06]'
                    : 'text-space-secondary hover:text-white'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2 border-t border-white/[0.06] pt-4">
              <button
                onClick={() => onLocaleChange?.(locale === 'en' ? 'zh' : 'en')}
                className="flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 text-sm font-medium text-space-secondary transition-all duration-200 hover:border-white/[0.15] hover:text-white"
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
