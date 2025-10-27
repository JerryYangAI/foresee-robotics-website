'use client';

import { useLocale } from '@/app/providers';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';

export function LocaleWrapper({ children }: { children: React.ReactNode }) {
  const { locale, setLocale } = useLocale();

  return (
    <>
      <Navbar locale={locale} onLocaleChange={setLocale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
