'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { products } from '@/data/products';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ProductsPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language?.startsWith('zh') ? 'zh' : 'en') as 'en' | 'zh';

  const content = {
    en: {
      title: 'Our Products',
      subtitle: 'We design and deliver production-ready embodied AI robots for our clients, liberating industrial workers from tedious, laborious, and even dangerous repetitive tasks, while improving productivity and reducing costs',
    },
    zh: {
      title: '我们的产品',
      subtitle: '我们为客户设计，交付，具备实质生产能力的具身智能机器人，让产业工人从枯燥，繁重甚至危险的重复性的劳动中解放出来，提高生产效率的同时也为客户降低成本',
    },
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              {content[locale].subtitle}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="space-y-24">
            {products.map((product, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={product.id}
                  className={`grid gap-12 lg:grid-cols-2 ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  <div className={`flex flex-col justify-center ${isEven ? '' : 'lg:col-start-2'}`}>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                      {product.name[locale]}
                    </h2>

                    <div className="mt-8 space-y-4">
                      {product.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-start gap-3"
                        >
                          <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-deep/10 dark:bg-brand-amber/10">
                            <Check className="h-3 w-3 text-brand-deep dark:text-brand-amber" />
                          </div>
                          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                            {feature.text[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                    <div className="aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-brand-deep/5 to-brand-amber/5 shadow-xl dark:border-gray-800">
                      <div className="relative h-full w-full">
                        <Image
                          src={product.image}
                          alt={product.name[locale]}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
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
