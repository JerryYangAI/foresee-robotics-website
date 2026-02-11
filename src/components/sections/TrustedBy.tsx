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
    statsRow1: [
      { value: '25+', label: 'Industries Served' },
      { value: '25,000+', label: 'Robots Deployed' },
      { value: '4,000+', label: 'Factories Using Foresee' },
    ],
    statsRow2: [
      { value: '1.3yr', label: 'Average Payback' },
      { value: '3-8×', label: 'Faster Deployment' },
      { value: '4.7×', label: 'Average Customer ROI' },
    ],
  },
  zh: {
    title: '服务顶级汽车制造生产线',
    description: '我们的具身智能机器人已部署在领先的汽车制造工厂，为一级供应商（Tier-1）确保零缺陷生产与自动化质量控制。',
    statsRow1: [
      { value: '25+', label: '应用行业数量' },
      { value: '25,000+', label: '机器人部署数量' },
      { value: '4,000+', label: '使用Foresee Robotics的工厂数量' },
    ],
    statsRow2: [
      { value: '1.3年', label: '平均投资回收周期' },
      { value: '3-8倍', label: '部署时间加速' },
      { value: '4.7倍', label: '平均客户 ROI' },
    ],
  },
};

const clientLogos = {
  en: [
    { name: 'Tier-1 Automotive Supplier', icon: Car },
    { name: 'Global Manufacturing Partner', icon: Factory },
    { name: 'Industrial Automation Leader', icon: Cog },
    { name: 'Automotive OEM', icon: Building2 },
  ],
  zh: [
    { name: '一级汽车零部件供应商', icon: Car },
    { name: '全球制造合作伙伴', icon: Factory },
    { name: '工业自动化领军企业', icon: Cog },
    { name: '汽车整车制造商', icon: Building2 },
  ],
};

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
          {clientLogos[locale].map((client, index) => {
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

        <div className="mt-16 py-16 border-t border-white/[0.06]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10">
            {t.statsRow1.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-[5rem] font-bold text-white leading-none tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-3 text-sm md:text-base font-medium text-space-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10 mt-12">
            {t.statsRow2.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-[5rem] font-bold text-space-cold-blue leading-none tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-3 text-sm md:text-base font-medium text-space-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
