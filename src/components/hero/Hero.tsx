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
    <section className="relative min-h-screen overflow-hidden bg-industrial-carbon no-grid">
      {/* Engineering Blueprint Grid - more visible for technical feel */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Additional fine grid for blueprint effect */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '10px 10px',
        }}
      />
      
      {/* Technical coordinates label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-widest text-white/20">
        X:0.000 Y:0.000 Z:0.000
      </div>
      
      {/* Corner brackets decoration */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l-2 border-t-2 border-industrial-safety-orange opacity-60" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r-2 border-t-2 border-industrial-safety-orange opacity-60" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-l-2 border-b-2 border-industrial-safety-orange opacity-60" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r-2 border-b-2 border-industrial-safety-orange opacity-60" />

      <Container className="relative z-10 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Column: Content */}
          <div className="z-10">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
                {content[locale].status}
              </span>
            </div>
            
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl tracking-tight">
              {content[locale].title}
            </h1>

            <p className="mt-6 text-lg text-gray-400 md:text-xl leading-relaxed">
              {content[locale].subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/solutions"
                className="group inline-flex items-center justify-center gap-2 bg-industrial-safety-orange px-8 py-4 font-mono text-xs tracking-widest uppercase text-white transition-all hover:bg-orange-600"
              >
                {content[locale].cta1}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/30 px-8 py-4 font-mono text-xs tracking-widest uppercase text-white transition-all hover:bg-white/10 hover:border-white/50"
              >
                {content[locale].cta2}
              </Link>
            </div>
            
            {/* Tech specs line */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-industrial-safety-orange">99.9%</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted mt-1">ACCURACY</div>
                </div>
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-industrial-safety-orange">50+</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted mt-1">PRODUCTION LINES</div>
                </div>
                <div>
                  <div className="font-mono text-2xl md:text-3xl font-semibold text-industrial-safety-orange">24/7</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted mt-1">OPERATION</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Robot Image */}
          <div className="relative">
            <div className="relative aspect-square w-full max-w-2xl mx-auto">
              {/* Frame decoration */}
              <div className="absolute -inset-4 border border-white/10" />
              <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-industrial-safety-orange" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-industrial-safety-orange" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-industrial-safety-orange" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-industrial-safety-orange" />
              
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src="/fly-scan-robot.png"
                  alt="Fly-Scan Robot - Foresee Embodied Intelligence"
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

      {/* Crosshair at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center pb-8">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-industrial-safety-orange/50" />
        <span className="font-mono text-industrial-safety-orange text-lg mt-2">+</span>
      </div>
    </section>
  );
}
