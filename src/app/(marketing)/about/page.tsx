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
      pageTitle: 'Our Mission and Vision',
      mission: {
        title: 'Our Mission',
        content: "At Foresee Embodied Intelligence, we are pioneering the future of AI by creating intelligent systems that don't just think, but act in the physical world. Our embodied AI solutions bridge the gap between digital intelligence and physical capability.",
      },
      vision: {
        title: 'Our Vision',
        content: 'Aid the world with AI',
      },
      valuesTitle: 'Our Values',
    },
    zh: {
      pageTitle: '我们的使命和愿景',
      mission: {
        title: '我们的使命',
        content: '在前瞻具身智能，我们正在开创AI的未来，创造不仅能思考、更能在物理世界中行动的智能系统。我们的具身AI解决方案连接了数字智能与物理能力之间的鸿沟。',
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
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              {content[locale].pageTitle}
            </h1>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {content[locale].mission.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  {content[locale].mission.content}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {content[locale].vision.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  {content[locale].vision.content}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-gray-50 py-20 dark:bg-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              {content[locale].valuesTitle}
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {value.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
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
