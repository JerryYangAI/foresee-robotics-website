'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { Building2, Users, Target, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AboutPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  const content = {
    en: {
      futureVision: 'As intelligence moves from "the brain on the screen" to "the body that perceives and acts," the world will be reorganized. With a closed-loop architecture of perception-decision-execution, we integrate Transformers with real-time control, enabling robots to safely collaborate, autonomously learn, and continuously evolve in factories, hospitals, logistics, and homes. They don\'t just replace physical labor—they amplify human creativity, serving as reliable colleagues, gentle assistants, and precise tools, reshaping production methods and service experiences. Making every interaction with the physical world more efficient, more sustainable, and more humane.',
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
      futureVision: '当智能从"屏幕里的大脑"走向"会感知、会行动的身体"，世界将被重新组织。我们以感知—决策—执行的闭环架构，将Transformer与实时控制融合，让机器人在工厂、医院、物流与家庭中安全协作、自主学习、持续进化。它们不只替代体力，更放大人的创造力，像可靠同事、温和助手与精准工具，重塑生产方式与服务体验。让每一次触达物理世界的动作，都更高效、更可持续、更有人性。',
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
      icon: Target,
      title: { en: 'Innovation', zh: '创新' },
      description: {
        en: 'Pushing the boundaries of embodied AI technology',
        zh: '突破具身智能技术的边界',
      },
    },
    {
      icon: Users,
      title: { en: 'Collaboration', zh: '协作' },
      description: {
        en: 'Working closely with industry partners',
        zh: '与行业伙伴紧密合作',
      },
    },
    {
      icon: Award,
      title: { en: 'Excellence', zh: '卓越' },
      description: {
        en: 'Delivering world-class solutions',
        zh: '提供世界级的解决方案',
      },
    },
    {
      icon: Building2,
      title: { en: 'Impact', zh: '影响' },
      description: {
        en: 'Transforming manufacturing industries',
        zh: '改变制造业',
      },
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 md:text-2xl md:leading-relaxed">
              {content[locale].futureVision}
            </p>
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

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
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
