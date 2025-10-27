'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { IntelligenceLine } from '@/components/animations/IntelligenceLine';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  locale?: 'en' | 'zh';
}

export function Hero({ locale = 'en' }: HeroProps) {
  const content = {
    en: {
      title: 'Foresee the Future',
      subtitle: 'Act with Intelligence',
      description: 'Leading the revolution in embodied artificial intelligence. Building intelligent systems that perceive, think, and act in the physical world.',
      ctaPrimary: 'Explore Solutions',
      ctaSecondary: 'Contact Us',
    },
    zh: {
      title: '预见未来',
      subtitle: '智行当下',
      description: '引领具身人工智能革命。构建能够在物理世界中感知、思考和行动的智能系统。',
      ctaPrimary: '探索解决方案',
      ctaSecondary: '联系我们',
    },
  };

  const t = content[locale];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
      <Container className="py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-5xl font-bold leading-tight text-brand-blue dark:text-brand-amber md:text-6xl lg:text-7xl">
              {t.title}
            </h1>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              {t.subtitle}
            </h2>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 md:text-xl">
              {t.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/solutions">
                <Button size="lg" variant="primary">
                  {t.ctaPrimary}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline">
                  {t.ctaSecondary}
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <IntelligenceLine
              width={500}
              height={400}
              strokeWidth={3}
              animate={true}
              className="w-full max-w-lg"
            />
          </motion.div>
        </div>
      </Container>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
    </section>
  );
}
