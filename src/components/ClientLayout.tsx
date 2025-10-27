'use client';

import { useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
import '@/lib/i18n';

const LOCALE_STORAGE_KEY = 'foresee-locale';

export function ClientLayout({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [locale, setLocale] = useState<'en' | 'zh'>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as 'en' | 'zh' | null;
    const initialLocale = savedLocale || 'en';
    setLocale(initialLocale);
    i18n.changeLanguage(initialLocale);
  }, [i18n]);

  const handleLocaleChange = (newLocale: 'en' | 'zh') => {
    setLocale(newLocale);
    i18n.changeLanguage(newLocale);
    localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
