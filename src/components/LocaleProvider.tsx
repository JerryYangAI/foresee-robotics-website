'use client';

import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

export function LocaleProvider({ children }: { children: (locale: 'en' | 'zh') => React.ReactNode }) {
  const { i18n } = useTranslation();
  const [locale, setLocale] = useState<'en' | 'zh'>('en');

  useEffect(() => {
    setLocale(i18n.language as 'en' | 'zh');
    
    const handleLanguageChange = (lng: string) => {
      setLocale(lng as 'en' | 'zh');
    };
    
    i18n.on('languageChanged', handleLanguageChange);
    
    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  return <>{children(locale)}</>;
}
