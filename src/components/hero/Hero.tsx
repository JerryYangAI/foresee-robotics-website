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
    cta1: 'EXPLORE SOLUTIONS',
    cta2: 'CONTACT US',
    status: 'STATUS: OPERATIONAL',
  },
  zh: {
    title: '领先的汽车制造具身智能机器人解决方案',
    subtitle: '从 Fly-Scan 座椅检测到工业打磨——将先进的 AI 视觉与控制技术带入您的生产线。',
    cta1: '了解解决方案',
    cta2: '联系我们',
    status: '状态：运行中',
  },
};

export function Hero({ locale = 'en' }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden no-grid" style={{ background: '#05070A' }}>
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-widest text-white/15">
        X:0.000 Y:0.000 Z:0.000
      </div>

      <div className="absolute top-8 left-8 hud-readout hidden md:block">SYS.REF // 001</div>
      <div className="absolute top-8 right-8 hud-readout hidden md:block">LAT 31.2 / LNG 121.5</div>
      <div className="absolute bottom-8 left-8 hud-readout hidden md:block">SCAN ACTIVE</div>
      <div className="absolute bottom-8 right-8 hud-readout hidden md:block">FPS: 120 / RES: 4K</div>
      
      <div className="absolute top-8 left-8 w-12 h-12 border-l-[0.5px] border-t-[0.5px] border-white/[0.125] opacity-60" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r-[0.5px] border-t-[0.5px] border-white/[0.125] opacity-60" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-l-[0.5px] border-b-[0.5px] border-white/[0.125] opacity-60" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r-[0.5px] border-b-[0.5px] border-white/[0.125] opacity-60" />

      <Container className="relative z-10" style={{ paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="z-10">
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                {content[locale].status}
              </span>
            </div>
            
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl tracking-tight">
              {content[locale].title}
            </h1>

            <p className="mt-6 text-lg text-space-body md:text-xl leading-relaxed">
              {content[locale].subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 bg-space-cold-blue px-8 py-4 font-mono text-xs tracking-widest uppercase text-white transition-all duration-300 hover:bg-[#0066DD] hover:shadow-[0_0_15px_rgba(0,122,255,0.3)]"
              >
                {content[locale].cta1}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-[0.5px] border-white/[0.125] px-8 py-4 font-mono text-xs tracking-widest uppercase text-white transition-all duration-300 hover:border-white/30 hover:bg-white/[0.03] hover:shadow-[0_0_5px_rgba(0,122,255,0.15)]"
              >
                {content[locale].cta2}
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-space-cold-blue">99.9%</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-space-secondary mt-1">ACCURACY</div>
                </div>
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-space-cold-blue">50+</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-space-secondary mt-1">PRODUCTION LINES</div>
                </div>
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-space-cold-blue">24/7</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-space-secondary mt-1">OPERATION</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -m-20" style={{
              background: 'radial-gradient(circle at center, rgba(0, 122, 255, 0.06) 0%, transparent 70%)',
            }} />

            <div className="relative aspect-[4/3] w-full max-w-2xl mx-auto">
              <div className="absolute -inset-4 border-[0.5px] border-white/[0.08]" />
              <div className="absolute -top-2 -left-2 w-4 h-4 border-l-[0.5px] border-t-[0.5px] border-space-cold-blue" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-r-[0.5px] border-t-[0.5px] border-space-cold-blue" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-[0.5px] border-b-[0.5px] border-space-cold-blue" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-[0.5px] border-b-[0.5px] border-space-cold-blue" />
              
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src="/hero-robot.png"
                  alt="Robotic Actuator - Foresee Embodied Intelligence"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center pb-8">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-space-cold-blue/30" />
        <span className="font-mono text-space-cold-blue/50 text-lg mt-2">+</span>
      </div>
    </section>
  );
}
