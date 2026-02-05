'use client';

import React from 'react';
import { features } from '@/data/features';
import { Container } from '@/components/ui/Container';

interface FeatureGridProps {
  locale?: 'en' | 'zh';
}

export function FeatureGrid({ locale = 'en' }: FeatureGridProps) {
  return (
    <section className="relative overflow-hidden bg-industrial-lab-white py-20 md:py-32">
      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
              {locale === 'en' ? '// TECHNOLOGY' : '// 技术实力'}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-industrial-carbon md:text-4xl tracking-tight">
            {locale === 'en' ? 'Core Capabilities' : '核心能力'}
          </h2>
          <p className="mt-4 text-lg text-industrial-muted">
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
                className="group relative border border-[#E2E8F0] bg-transparent p-6 transition-colors duration-200 hover:border-industrial-safety-orange dark:border-industrial-border-dark dark:hover:border-industrial-safety-orange"
              >
                {/* Top-left corner block (10x10px) */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-industrial-border group-hover:bg-industrial-safety-orange transition-colors" />
                
                {/* Top-right serial number */}
                <div className="absolute top-3 right-3 font-mono text-[10px] tracking-widest text-industrial-muted">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div className="mb-4 mt-2 inline-flex items-center justify-center w-10 h-10 border border-[#E2E8F0] transition-colors group-hover:border-industrial-safety-orange dark:border-industrial-border-dark">
                  <IconComponent
                    size={20}
                    className="text-industrial-muted transition-colors group-hover:text-industrial-safety-orange"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-base font-bold text-industrial-carbon tracking-tight dark:text-white">
                  {feature.title[locale]}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-industrial-muted">
                  {feature.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Corner crosshairs for the entire section */}
      <div className="absolute top-8 left-8 font-mono text-industrial-border text-sm opacity-30">+</div>
      <div className="absolute top-8 right-8 font-mono text-industrial-border text-sm opacity-30">+</div>
      <div className="absolute bottom-8 left-8 font-mono text-industrial-border text-sm opacity-30">+</div>
      <div className="absolute bottom-8 right-8 font-mono text-industrial-border text-sm opacity-30">+</div>
    </section>
  );
}
