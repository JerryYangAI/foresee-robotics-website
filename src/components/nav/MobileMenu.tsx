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
    <div className="fixed inset-0 z-50 bg-[rgba(5,7,10,0.95)] backdrop-blur-[25px] md:hidden">
      <div className="flex h-full flex-col p-6">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              'py-4 text-lg font-medium transition-all duration-300',
              pathname === item.href
                ? 'text-space-cold-blue'
                : 'text-space-secondary hover:text-space-cold-blue'
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
