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
    <section className="relative border-y border-white/[0.08]" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
      <div className="absolute top-8 left-8 hud-readout hidden md:block">MODULE // PARTNERS</div>
      <div className="absolute top-8 right-8 hud-readout hidden md:block">TRUST INDEX: 98.7%</div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <span className="font-mono text-space-secondary text-xl px-4" style={{ background: '#05070A' }}>+</span>
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl tracking-tight">
            {t.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-space-body">
            {t.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {clientLogos.map((client, index) => {
            const Icon = client.icon;
            return (
              <div
                key={index}
                className="group relative flex flex-col items-center justify-center border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-6 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
              >
                <div className="absolute top-0 left-0 w-3 h-3 border-l-[0.5px] border-t-[0.5px] border-space-cold-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-0 right-0 w-3 h-3 border-r-[0.5px] border-t-[0.5px] border-space-cold-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-l-[0.5px] border-b-[0.5px] border-space-cold-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-r-[0.5px] border-b-[0.5px] border-space-cold-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex h-14 w-14 items-center justify-center border-[0.5px] border-white/[0.125] transition-all duration-300 group-hover:border-space-cold-blue group-hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]">
                  <Icon className="h-7 w-7 text-space-secondary transition-colors duration-300 group-hover:text-space-cold-blue" />
                </div>
                <span className="mt-3 text-center font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-px border-[0.5px] border-white/[0.125]" style={{ background: 'rgba(255,255,255,0.125)' }}>
          {t.stats.map((stat, index) => (
            <div key={index} className="text-center py-8 px-4" style={{ background: '#05070A' }}>
              <div className="font-mono text-3xl font-semibold text-space-cold-blue md:text-4xl tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
