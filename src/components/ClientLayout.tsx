'use client';

import { useState, ReactNode } from 'react';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';

export function ClientLayout({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<'en' | 'zh'>('en');

  return (
    <>
      <Navbar locale={locale} onLocaleChange={setLocale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
