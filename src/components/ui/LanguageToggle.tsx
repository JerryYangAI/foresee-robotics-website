'use client';

import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function LanguageToggle() {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('preferred-language');
    if (saved && (saved === 'en' || saved === 'zh')) {
      i18n.changeLanguage(saved);
    }
  }, [i18n]);

  const handleLanguageChange = (lang: 'en' | 'zh') => {
    i18n.changeLanguage(lang);
    localStorage.setItem('preferred-language', lang);
    setShowMenu(false);
  };

  if (!mounted) {
    return (
      <button
        className="flex h-9 w-9 items-center justify-center border border-industrial-border bg-white transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
        aria-label="Toggle language"
      >
        <Globe size={18} className="text-industrial-muted" />
      </button>
    );
  }

  const currentLang = i18n.language || 'en';

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex h-9 items-center gap-2 border border-industrial-border bg-white px-3 transition-colors hover:border-industrial-carbon dark:border-gray-700 dark:bg-gray-900 dark:hover:border-white"
        aria-label="Toggle language"
        aria-expanded={showMenu}
      >
        <Globe size={18} className="text-industrial-muted" />
        <span className="font-mono text-xs tracking-widest text-industrial-carbon dark:text-gray-300">
          {currentLang.toUpperCase()}
        </span>
      </button>

      <AnimatePresence>
        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 z-50 mt-2 w-32 overflow-hidden border border-industrial-border bg-white dark:border-gray-700 dark:bg-gray-900"
            >
              <button
                onClick={() => handleLanguageChange('en')}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left font-mono text-xs tracking-wider transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  currentLang === 'en'
                    ? 'bg-industrial-safety-orange/10 font-semibold text-industrial-safety-orange'
                    : 'text-industrial-carbon dark:text-gray-300'
                }`}
              >
                <span>ENGLISH</span>
              </button>
              <button
                onClick={() => handleLanguageChange('zh')}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left font-mono text-xs tracking-wider transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  currentLang === 'zh'
                    ? 'bg-industrial-safety-orange/10 font-semibold text-industrial-safety-orange'
                    : 'text-industrial-carbon dark:text-gray-300'
                }`}
              >
                <span>中文</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
