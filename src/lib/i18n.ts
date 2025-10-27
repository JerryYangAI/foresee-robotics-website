import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

if (typeof window !== 'undefined') {
  i18n.use(initReactI18next).init({
    resources: {},
    lng: 'en',
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

  const loadLocale = async (lang: string) => {
    try {
      const common = await import(`../../public/locales/${lang}/common.json`);
      i18n.addResourceBundle(lang, 'common', common.default || common, true, true);
    } catch (error) {
      console.error(`Failed to load locale ${lang}:`, error);
    }
  };

  loadLocale('en');
  loadLocale('zh');
}

export default i18n;
