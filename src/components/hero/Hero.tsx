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
    <section className="relative min-h-screen overflow-hidden" style={{ background: '#111111' }}>
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(0, 122, 255, 0.08) 0%, transparent 60%)',
      }} />

      <Container className="relative z-10 py-20 md:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="z-10">
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl tracking-tight">
              {content[locale].title}
            </h1>

            <p className="mt-6 text-lg text-space-body md:text-xl leading-relaxed">
              {content[locale].subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-space-cold-blue px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#0066DD]"
              >
                {content[locale].cta1}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.04]"
              >
                {content[locale].cta2}
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-10">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-space-cold-blue">99.9%</div>
                  <div className="text-sm text-space-secondary mt-1">{locale === 'en' ? 'Accuracy' : '检测精度'}</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-space-cold-blue">50+</div>
                  <div className="text-sm text-space-secondary mt-1">{locale === 'en' ? 'Production Lines' : '生产线'}</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-space-cold-blue">24/7</div>
                  <div className="text-sm text-space-secondary mt-1">{locale === 'en' ? 'Operation' : '持续运行'}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -m-20" style={{
              background: 'radial-gradient(circle at center, rgba(0, 122, 255, 0.04) 0%, transparent 70%)',
            }} />

            <div className="relative aspect-[4/3] w-full max-w-2xl mx-auto rounded-xl overflow-hidden">
              <Image
                src="/hero-product.png"
                alt="Fly-Scan Seat Inspection Robot - Foresee Embodied Intelligence"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
