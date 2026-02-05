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
      { value: '50+', label: 'Production Lines' },
      { value: '99.9%', label: 'Inspection Accuracy' },
      { value: '24/7', label: 'Continuous Operation' },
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
    <Section className="bg-gradient-to-b from-gray-50 to-white dark:from-brand-black/50 dark:to-brand-black">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-deep dark:text-white md:text-4xl">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          {t.description}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {clientLogos.map((client, index) => {
          const Icon = client.icon;
          return (
            <div
              key={index}
              className="group flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-brand-amber hover:shadow-md dark:border-gray-700 dark:bg-brand-black/50 dark:hover:border-brand-amber"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-brand-amber/10 dark:bg-gray-800 dark:group-hover:bg-brand-amber/20">
                <Icon className="h-8 w-8 text-gray-400 transition-colors group-hover:text-brand-amber dark:text-gray-500" />
              </div>
              <span className="mt-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                {client.name}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-3 gap-8 rounded-2xl bg-brand-deep p-8 dark:bg-brand-deep/80">
        {t.stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-3xl font-bold text-brand-amber md:text-4xl">
              {stat.value}
            </div>
            <div className="mt-1 text-sm text-gray-300 md:text-base">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
