'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/data/nav';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  locale?: 'en' | 'zh';
  onClose: () => void;
}

export function MobileMenu({ locale = 'en', onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const items = navItems[locale];

  return (
    <div className="fixed inset-0 z-50 bg-[#111111]/95 backdrop-blur-xl md:hidden">
      <div className="flex h-full flex-col p-6">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              'py-4 text-lg font-medium transition-all duration-200 rounded-lg px-3',
              pathname === item.href
                ? 'text-white bg-white/[0.06]'
                : 'text-space-secondary hover:text-white'
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
