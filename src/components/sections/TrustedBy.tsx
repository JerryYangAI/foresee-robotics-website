'use client';

import React from 'react';
import { Building2, Factory, Car, Cog } from 'lucide-react';

interface TrustedByProps {
  locale?: 'en' | 'zh';
}

const content = {
  en: {
    title: 'Proven in Top-Tier Automotive Production Lines',
    description: 'Our robots are currently deployed in leading automotive factories, ensuring zero-defect production for Tier-1 suppliers.',
    stats: [
      { value: '50+', label: 'Production Lines' },
      { value: '99.9%', label: 'Accuracy' },
      { value: '24/7', label: 'Operation' },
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
    <section className="relative border-y border-white/[0.06] py-20 md:py-28" style={{ background: '#111111' }}>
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
                className="group relative flex flex-col items-center justify-center border border-white/[0.08] bg-[#1a1a1a] rounded-xl p-6 transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.05] transition-all duration-300 group-hover:bg-space-cold-blue/10">
                  <Icon className="h-7 w-7 text-space-secondary transition-colors duration-300 group-hover:text-space-cold-blue" />
                </div>
                <span className="mt-3 text-center text-xs font-medium text-space-secondary">
                  {client.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4">
          {t.stats.map((stat, index) => (
            <div key={index} className="text-center rounded-xl bg-[#1a1a1a] border border-white/[0.08] py-8 px-4">
              <div className="text-3xl font-bold text-space-cold-blue md:text-4xl tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-space-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
