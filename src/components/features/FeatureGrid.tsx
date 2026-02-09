'use client';

import React from 'react';
import { features } from '@/data/features';
import { Container } from '@/components/ui/Container';

interface FeatureGridProps {
  locale?: 'en' | 'zh';
}

export function FeatureGrid({ locale = 'en' }: FeatureGridProps) {
  return (
    <section className="relative overflow-hidden no-grid" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
      <div className="absolute top-8 left-8 hud-readout hidden md:block">MODULE // TECH</div>
      <div className="absolute top-8 right-8 hud-readout hidden md:block">REV 2.4.1</div>

      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-space-cold-blue">
              {locale === 'en' ? '// TECHNOLOGY' : '// 技术实力'}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white md:text-4xl tracking-tight">
            {locale === 'en' ? 'Core Capabilities' : '核心能力'}
          </h2>
          <p className="mt-4 text-lg text-space-body">
            {locale === 'en' 
              ? 'Advanced technology meets practical innovation' 
              : '先进技术与实用创新的完美结合'}
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;

            return (
              <div
                key={feature.id}
                className="group relative border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-6 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
              >
                <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-white/[0.125] group-hover:bg-space-cold-blue transition-colors duration-300" />
                
                <div className="absolute top-3 right-3 font-mono text-[10px] tracking-widest text-space-secondary">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="mb-4 mt-2 inline-flex items-center justify-center w-10 h-10 border-[0.5px] border-white/[0.125] transition-all duration-300 group-hover:border-space-cold-blue group-hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]">
                  <IconComponent
                    size={20}
                    className="text-space-secondary transition-colors duration-300 group-hover:text-space-cold-blue"
                  />
                </div>

                <h3 className="mb-3 text-base font-bold text-white tracking-tight">
                  {feature.title[locale]}
                </h3>

                <p className="text-sm leading-relaxed text-space-body">
                  {feature.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </Container>

      <div className="absolute top-8 left-8 font-mono text-white/10 text-sm">+</div>
      <div className="absolute top-8 right-8 font-mono text-white/10 text-sm">+</div>
      <div className="absolute bottom-8 left-8 font-mono text-white/10 text-sm">+</div>
      <div className="absolute bottom-8 right-8 font-mono text-white/10 text-sm">+</div>
    </section>
  );
}
