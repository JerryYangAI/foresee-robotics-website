'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { Heart, Shield, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AboutPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  const content = {
    en: {
      pageTitle: 'About Us',
      mission: {
        title: 'About Us',
        content: 'Foresee Embodied Intelligence was founded in 2021 as an AI technology company focusing on algorithmic research and applications in robot "vision", "position control", "force control" and "intelligent end-effectors". We design and deliver various intelligent agents, such as fly-scan inspection robots, ironing robots, grinding robots, assembly robots, and wrapping robots, helping people break free from tedious, heavy, and even dangerous work environments, and driving social progress.',
      },
      vision: {
        title: 'Our Vision',
        content: 'Aid the world with AI',
      },
      valuesTitle: 'Our Values',
    },
    zh: {
      pageTitle: '关于我们',
      mission: {
        title: '关于我们',
        content: '知来具身成立于2021年，是一家AI科创企业，聚焦于机器人"视觉"、"位控"、"力控"和"智能末端"的算法研究与应用。设计并交付各种智能体，比如飞拍检测机器人、熨烫机器人、打磨机器人、装配机器人、包覆机器人，帮助人们从枯燥、繁重，甚至危险的工作环境中解脱出来，并推动社会进步。',
      },
      vision: {
        title: '我们的愿景',
        content: '让世间充满AI',
      },
      valuesTitle: '我们的价值观',
    },
  };

  const values = [
    {
      icon: Heart,
      title: { en: 'Kindness', zh: '向善' },
      description: {
        en: 'Care for life, empower effectiveness, share growth',
        zh: '关爱生命 赋能成效 共享成长',
      },
    },
    {
      icon: Shield,
      title: { en: 'Sincerity', zh: '真诚' },
      description: {
        en: 'Sincerity first, trust foundation, unity forward',
        zh: '真诚为本 信任为基 团结致远',
      },
    },
    {
      icon: Zap,
      title: { en: 'Courage', zh: '勇气' },
      description: {
        en: 'Reject mediocrity, dare to innovate, brave to take responsibility',
        zh: '拒绝平庸 敢于创新 勇于担当',
      },
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // ABOUT</div>
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {content[locale].pageTitle}
            </h1>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // MISSION</div>
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  {content[locale].mission.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-space-body">
                  {content[locale].mission.content}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white">
                  {content[locale].vision.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-space-body">
                  {content[locale].vision.content}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // VALUES</div>
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              {content[locale].valuesTitle}
            </h2>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-6 text-center transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center border-[0.5px] border-white/[0.125] text-space-secondary group-hover:border-white/20 group-hover:text-space-cold-blue transition-all duration-300">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {value.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-space-body">
                    {value.description[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
