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
    <div className="fixed inset-0 z-50 bg-white dark:bg-brand-black md:hidden">
      <div className="flex h-full flex-col p-6">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              'py-4 text-lg font-medium transition-colors',
              pathname === item.href
                ? 'text-brand-blue dark:text-brand-amber'
                : 'text-gray-600 hover:text-brand-blue dark:text-gray-400 dark:hover:text-brand-amber'
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
