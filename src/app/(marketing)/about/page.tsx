import React from 'react';
import { Container } from '@/components/ui/Container';
import { IntelligenceLine } from '@/components/animations/IntelligenceLine';
import { Building2, Users, Target, Award } from 'lucide-react';

export default function AboutPage() {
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
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              <span className="block">About Foresee</span>
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                关于前瞻
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Leading the revolution in embodied intelligence
              <br />
              引领具身智能革命
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-3xl">
            <IntelligenceLine />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Our Mission / 我们的使命
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  At Foresee Embodied Intelligence, we are pioneering the future
                  of AI by creating intelligent systems that don't just think, but
                  act in the physical world. Our embodied AI solutions bridge the
                  gap between digital intelligence and physical capability.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  在前瞻具身智能，我们正在开创AI的未来，创造不仅能思考、更能在物理世界中行动的智能系统。我们的具身AI解决方案连接了数字智能与物理能力之间的鸿沟。
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Our Vision / 我们的愿景
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  We envision a future where intelligent machines work seamlessly
                  alongside humans, enhancing productivity, safety, and quality of
                  life across all industries.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  我们设想一个未来，智能机器与人类无缝协作，提升各行业的生产力、安全性和生活质量。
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
              Our Values / 我们的价值观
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
                    {value.title.en}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {value.title.zh}
                  </p>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {value.description.en}
                  </p>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {value.description.zh}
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
