import React from 'react';
import { Container } from '@/components/ui/Container';
import { useCases } from '@/data/useCases';
import { Eye, Hand, Cog, Zap } from 'lucide-react';

export default function SolutionsPage() {
  const icons = [Eye, Hand, Cog, Zap];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              <span className="block">Our Solutions</span>
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                我们的解决方案
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Comprehensive embodied AI solutions for automotive manufacturing
              <br />
              汽车制造领域的全面具身智能解决方案
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="space-y-16">
            {useCases.map((useCase, index) => {
              const Icon = icons[index % icons.length];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={useCase.id}
                  id={useCase.anchor}
                  className={`grid gap-12 lg:grid-cols-2 ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  <div className={`flex flex-col justify-center ${isEven ? '' : 'lg:col-start-2'}`}>
                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                      {useCase.title.en}
                    </h2>
                    <p className="mt-2 text-2xl font-semibold text-gray-700 dark:text-gray-300">
                      {useCase.title.zh}
                    </p>
                    <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                      {useCase.description.en}
                    </p>
                    <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                      {useCase.description.zh}
                    </p>
                  </div>

                  <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                    <div className="aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-brand-deep/10 to-brand-amber/10 dark:border-gray-800">
                      <div className="flex h-full items-center justify-center">
                        <Icon className="h-32 w-32 text-brand-deep/20 dark:text-brand-amber/20" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
