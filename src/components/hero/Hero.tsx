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
    title: 'Empowering the Future of Automotive Manufacturing with Embodied AI',
    subtitle: 'Foresee Robotics integrates deep industry know-how with embodied AI, bringing artificial intelligence from the lab to the world\'s most complex production lines. Foresee the Future, Automate the Present.',
    cta1: 'Explore Solutions',
    cta2: 'Contact Us',
  },
  zh: {
    title: '定义汽车制造业的具身智能标准',
    subtitle: 'Foresee Robotics 专注于汽车及零部件的大规模生产场景。我们将深厚的行业 Know-how 与具身人工智能深度融合，将 AI 从实验室带入全球最复杂的生产线。预见未来生产，智行工业当下。',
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10">
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-white leading-none tracking-tight">10+</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Industries Served' : '应用行业数量'}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-white leading-none tracking-tight">5,000+</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Robots Deployed' : '机器人部署数量'}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-white leading-none tracking-tight">200+</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Factories Using Foresee' : '使用Foresee Robotics的工厂数量'}</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10 mt-8">
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-space-cold-blue leading-none tracking-tight">{locale === 'en' ? '1.3yr' : '1.3年'}</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Average Payback' : '平均投资回收周期'}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-space-cold-blue leading-none tracking-tight">3-8×</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Faster Deployment' : '部署时间加速'}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-[3.5rem] font-bold text-space-cold-blue leading-none tracking-tight">4.7×</div>
                  <div className="text-sm text-space-secondary mt-2">{locale === 'en' ? 'Average Customer ROI' : '平均客户 ROI'}</div>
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
