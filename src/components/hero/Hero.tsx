'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  locale?: 'en' | 'zh';
}

const content = {
  en: {
    title: 'Leading Embodied AI Robotics for Automotive Manufacturing',
    subtitle: 'From Fly-Scan Seat Inspection to Industrial Grinding—bringing advanced AI vision and control to your production line.',
    cta1: 'Explore Solutions',
    cta2: 'Contact Us',
  },
  zh: {
    title: '领先的汽车制造具身智能机器人解决方案',
    subtitle: '从 Fly-Scan 座椅检测到工业打磨——将先进的 AI 视觉与控制技术带入您的生产线。',
    cta1: '了解解决方案',
    cta2: '联系我们',
  },
};

export function Hero({ locale = 'en' }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white dark:from-brand-black dark:via-brand-black/80 dark:to-brand-black">
      <Container className="py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Content */}
          <div className="z-10">
            <h1 className="text-4xl font-bold leading-tight text-brand-deep dark:text-white md:text-5xl lg:text-6xl">
              {content[locale].title}
            </h1>

            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 md:text-xl">
              {content[locale].subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-base font-semibold text-white transition-all hover:bg-brand-blue hover:shadow-lg dark:bg-brand-amber dark:text-brand-deep dark:hover:bg-brand-amber/90"
              >
                {content[locale].cta1}
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand-deep px-6 py-3 text-base font-semibold text-brand-deep transition-all hover:bg-brand-deep hover:text-white dark:border-brand-amber dark:text-brand-amber dark:hover:bg-brand-amber dark:hover:text-brand-deep"
              >
                {content[locale].cta2}
              </Link>
            </div>
          </div>

          {/* Right Column: Robot Image */}
          <div className="relative">
            <div className="relative aspect-square w-full max-w-2xl mx-auto">
              <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/fly-scan-robot.png"
                  alt="Fly-Scan Robot - Foresee Embodied Intelligence"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                  className="object-cover"
                  priority
                />

                {/* Glow effect */}
                <div className="absolute inset-0 -z-10 bg-gradient-radial from-brand-amber/20 via-transparent to-transparent blur-3xl" />
              </div>
            </div>
          </div>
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
