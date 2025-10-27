'use client';

import { useState, ReactNode } from 'react';
import { DefaultSeo } from 'next-seo';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
import { getDefaultSEO } from '@/lib/seo';

export function ClientLayout({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<'en' | 'zh'>('en');
  const seoConfig = getDefaultSEO(locale);

  return (
    <>
      <DefaultSeo {...seoConfig} />
      <Navbar locale={locale} onLocaleChange={setLocale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
