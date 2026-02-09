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
        className="flex h-9 w-9 items-center justify-center border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] transition-all duration-300 hover:border-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
        aria-label="Toggle language"
      >
        <Globe size={18} className="text-space-secondary" />
      </button>
    );
  }

  const currentLang = i18n.language || 'en';

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex h-9 items-center gap-2 border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] px-3 transition-all duration-300 hover:border-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
        aria-label="Toggle language"
        aria-expanded={showMenu}
      >
        <Globe size={18} className="text-space-secondary" />
        <span className="font-mono text-xs tracking-widest text-white">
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
              className="absolute right-0 z-50 mt-2 w-32 overflow-hidden border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.95)] backdrop-blur-[25px]"
            >
              <button
                onClick={() => handleLanguageChange('en')}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left font-mono text-xs tracking-wider transition-all duration-300 hover:bg-white/[0.05] ${
                  currentLang === 'en'
                    ? 'bg-space-cold-blue/10 font-semibold text-space-cold-blue'
                    : 'text-white'
                }`}
              >
                <span>ENGLISH</span>
              </button>
              <button
                onClick={() => handleLanguageChange('zh')}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left font-mono text-xs tracking-wider transition-all duration-300 hover:bg-white/[0.05] ${
                  currentLang === 'zh'
                    ? 'bg-space-cold-blue/10 font-semibold text-space-cold-blue'
                    : 'text-white'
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
