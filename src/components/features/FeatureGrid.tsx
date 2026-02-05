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
                className="group relative border border-industrial-border bg-white p-6 transition-all duration-300 hover:border-industrial-safety-orange"
              >
                {/* Index number */}
                <div className="absolute top-3 right-3 font-mono text-[9px] tracking-widest text-industrial-border">
                  {String(index + 1).padStart(2, '0')}
                </div>
                
                {/* Corner markers on hover */}
                <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 border border-industrial-border transition-colors group-hover:border-industrial-safety-orange">
                  <IconComponent
                    size={24}
                    className="text-industrial-muted transition-colors group-hover:text-industrial-safety-orange"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-3 text-lg font-bold text-industrial-carbon tracking-tight">
                  {feature.title[locale]}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-industrial-muted">
                  {feature.description[locale]}
                </p>

                {/* Bottom accent line on hover */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-industrial-safety-orange transition-all duration-300 group-hover:w-full" />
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
