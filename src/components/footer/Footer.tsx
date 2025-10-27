'use client';

import React from 'react';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/LogoMark';
import { Wordmark } from '@/components/brand/Wordmark';
import { Container } from '@/components/ui/Container';
import { footerLinks } from '@/data/nav';

interface FooterProps {
  locale?: 'en' | 'zh';
}

export function Footer({ locale = 'en' }: FooterProps) {
  const links = footerLinks[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-brand-black/50">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <LogoMark size={40} />
              <Wordmark locale={locale} />
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              {locale === 'en' 
                ? 'Foresee the Future, Act with Intelligence' 
                : '预见未来，智行当下'}
            </p>
          </div>

          {Object.entries(links).map(([key, section]) => (
            <div key={key}>
              <h3 className="mb-4 font-semibold text-brand-blue dark:text-brand-amber">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-brand-blue dark:text-gray-400 dark:hover:text-brand-amber"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">
          <p>
            {locale === 'en'
              ? `© ${year} Foresee Embodied Intelligence Co., Ltd. All rights reserved.`
              : `© ${year} 知来具身智能科技有限公司 版权所有`}
          </p>
        </div>
      </Container>
    </footer>
  );
}
