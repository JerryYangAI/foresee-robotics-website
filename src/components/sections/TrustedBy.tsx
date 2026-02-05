'use client';

import React from 'react';
import { Section } from '@/components/ui/Section';
import { Building2, Factory, Car, Cog } from 'lucide-react';

interface TrustedByProps {
  locale?: 'en' | 'zh';
}

const content = {
  en: {
    title: 'Proven in Top-Tier Automotive Production Lines',
    description: 'Our robots are currently deployed in leading automotive factories, ensuring zero-defect production for Tier-1 suppliers.',
    stats: [
      { value: '50+', label: 'PRODUCTION LINES' },
      { value: '99.9%', label: 'ACCURACY' },
      { value: '24/7', label: 'OPERATION' },
    ],
  },
  zh: {
    title: '服务顶级汽车制造生产线',
    description: '我们的具身智能机器人已部署在领先的汽车制造工厂，为一级供应商（Tier-1）确保零缺陷生产与自动化质量控制。',
    stats: [
      { value: '50+', label: '生产线' },
      { value: '99.9%', label: '检测精度' },
      { value: '24/7', label: '持续运行' },
    ],
  },
};

const clientLogos = [
  { name: 'Tier-1 Automotive Supplier', icon: Car },
  { name: 'Global Manufacturing Partner', icon: Factory },
  { name: 'Industrial Automation Leader', icon: Cog },
  { name: 'Automotive OEM', icon: Building2 },
];

export function TrustedBy({ locale = 'en' }: TrustedByProps) {
  const t = content[locale];

  return (
    <Section className="bg-industrial-lab-white border-y border-industrial-border">
      {/* Crosshair divider at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <span className="font-mono text-industrial-muted text-xl bg-industrial-lab-white px-4">+</span>
      </div>
      
      <div className="text-center">
        <h2 className="text-3xl font-bold text-industrial-carbon md:text-4xl tracking-tight">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-industrial-muted">
          {t.description}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {clientLogos.map((client, index) => {
          const Icon = client.icon;
          return (
            <div
              key={index}
              className="group relative flex flex-col items-center justify-center border border-industrial-border bg-white p-6 transition-all hover:border-industrial-safety-orange"
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-3 h-3 border-l border-t border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-r border-b border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex h-14 w-14 items-center justify-center border border-industrial-border transition-colors group-hover:border-industrial-safety-orange">
                <Icon className="h-7 w-7 text-industrial-muted transition-colors group-hover:text-industrial-safety-orange" />
              </div>
              <span className="mt-3 text-center font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
                {client.name}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-3 gap-px bg-industrial-border border border-industrial-border">
        {t.stats.map((stat, index) => (
          <div key={index} className="bg-industrial-carbon text-center py-8 px-4">
            <div className="font-mono text-3xl font-semibold text-industrial-safety-orange md:text-4xl tracking-tight">
              {stat.value}
            </div>
            <div className="mt-2 font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
