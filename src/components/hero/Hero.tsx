'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IntelligenceLine } from '@/components/animations/IntelligenceLine';
import { Container } from '@/components/ui/Container';
import { ArrowRight, TrendingUp, Calendar, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeroProps {
  locale?: 'en' | 'zh';
}

const content = {
  en: {
    title: 'Foresee the Future, Act with Intelligence',
    subtitle: 'Let intelligence move from abstract algorithms to the real world.',
    cta1: 'Explore Solutions',
    cta2: 'Contact Us',
    stats: {
      growth: '900%+ YoY revenue growth (2025)',
      orders: 'Orders booked to 2026',
      production: 'World-first embodied robots in production',
    },
  },
  zh: {
    title: '预见未来，智行当下',
    subtitle: '让智能从抽象算法走向真实世界，让机器理解世界、参与世界。',
    cta1: '了解解决方案',
    cta2: '联系我们',
    stats: {
      growth: '2025年同比增长900%+',
      orders: '订单已预订至2026年',
      production: '全球首创具身机器人量产',
    },
  },
};

const statsData = [
  { icon: TrendingUp, key: 'growth', color: 'text-green-500' },
  { icon: Calendar, key: 'orders', color: 'text-blue-500' },
  { icon: Sparkles, key: 'production', color: 'text-amber-500' },
];

export function Hero({ locale = 'en' }: HeroProps) {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white dark:from-brand-black dark:via-brand-black/80 dark:to-brand-black">
      <Container className="py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <motion.h1
              className="text-4xl font-bold leading-tight text-brand-deep dark:text-white md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {content.en.title}
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                {content.zh.title}
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 text-lg text-gray-600 dark:text-gray-300 md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {content.en.subtitle}
            </motion.p>
            <motion.p
              className="mt-2 text-base text-gray-500 dark:text-gray-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {content.zh.subtitle}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-base font-semibold text-white transition-all hover:bg-brand-blue hover:shadow-lg dark:bg-brand-amber dark:text-brand-deep dark:hover:bg-brand-amber/90"
              >
                {content.en.cta1}
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand-deep px-6 py-3 text-base font-semibold text-brand-deep transition-all hover:bg-brand-deep hover:text-white dark:border-brand-amber dark:text-brand-amber dark:hover:bg-brand-amber dark:hover:text-brand-deep"
              >
                {content.en.cta2}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: IntelligenceLine with Stats */}
          <motion.div
            className="relative"
            style={mounted ? { y, opacity } : {}}
          >
            <div className="relative aspect-square w-full max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative h-full w-full"
              >
                <IntelligenceLine
                  width={600}
                  height={600}
                  strokeWidth={3}
                  animate={true}
                  className="w-full h-full"
                />

                {/* Glow effect */}
                <div className="absolute inset-0 -z-10 bg-gradient-radial from-brand-amber/20 via-transparent to-transparent blur-3xl" />
              </motion.div>

              {/* Stats Chips Overlay */}
              <div className="absolute inset-0 flex flex-col justify-around p-4 md:p-8">
                {statsData.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <motion.div
                      key={stat.key}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
                      className={cn(
                        'relative backdrop-blur-md rounded-lg border border-white/20 bg-white/80 p-3 shadow-lg dark:border-gray-700/50 dark:bg-brand-black/80 md:p-4',
                        index === 0 && 'ml-0 max-w-xs',
                        index === 1 && 'ml-auto mr-0 max-w-xs',
                        index === 2 && 'ml-0 max-w-xs'
                      )}
                    >
                      <div className="flex items-start gap-2 md:gap-3">
                        <div
                          className={cn(
                            'rounded-lg bg-gray-100 p-2 dark:bg-gray-800',
                            stat.color
                          )}
                        >
                          <StatIcon size={16} className="md:h-5 md:w-5" />
                        </div>
                        <p className="text-xs font-medium text-gray-800 dark:text-gray-200 md:text-sm">
                          {content.en.stats[stat.key as keyof typeof content.en.stats]}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-brand-amber/5 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-brand-blue/5 blur-3xl" />
      </div>
    </section>
  );
}
