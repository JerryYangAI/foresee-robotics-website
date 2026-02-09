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
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // PRODUCTS</div>
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-space-body max-w-3xl mx-auto">
              {content[locale].subtitle}
            </p>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // CATALOG</div>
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
                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                      {product.name[locale]}
                    </h2>

                    <div className="mt-8 space-y-4">
                      {product.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-start gap-3"
                        >
                          <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center border-[0.5px] border-white/[0.125]">
                            <Check className="h-3 w-3 text-space-cold-blue" />
                          </div>
                          <p className="text-lg leading-relaxed text-space-body">
                            {feature.text[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                    <div className="aspect-square overflow-hidden border-[0.5px] border-white/[0.125]" style={{ background: '#05070A' }}>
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
