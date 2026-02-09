'use client';

import React from 'react';
import { features } from '@/data/features';
import { Container } from '@/components/ui/Container';

interface FeatureGridProps {
  locale?: 'en' | 'zh';
}

export function FeatureGrid({ locale = 'en' }: FeatureGridProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28" style={{ background: '#111111' }}>
      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-sm font-medium text-space-cold-blue">
              {locale === 'en' ? 'Technology' : '技术实力'}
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
                className="group relative border border-white/[0.08] bg-[#1a1a1a] rounded-xl p-6 transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg"
              >
                <div className="absolute top-4 right-4 text-xs font-medium text-space-secondary">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="mb-4 mt-2 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/[0.05] transition-all duration-300 group-hover:bg-space-cold-blue/10">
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
    </section>
  );
}
