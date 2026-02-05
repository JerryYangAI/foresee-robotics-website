'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { productCategories } from '@/data/productCategories';
import { useTranslation } from 'react-i18next';
import VideoShowcase from '@/components/VideoShowcase';
import { videos } from '@/data/videos';

export default function SolutionsPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language?.startsWith('zh') ? 'zh' : 'en') as 'en' | 'zh';

  const content = {
    en: {
      title: 'Industry Applications in Automotive Manufacturing',
    },
    zh: {
      title: '在汽车生产制造领域的行业应用',
    },
  };

  return (
    <>
      <section className="relative overflow-hidden bg-industrial-lab-white py-20 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-industrial-carbon md:text-5xl">
              {content[locale].title}
            </h1>
          </div>
        </Container>
      </section>

      <VideoShowcase videos={videos} />

      <section className="bg-white py-20 dark:bg-industrial-carbon md:py-32">
        <Container>
          <div className="space-y-24">
            {productCategories.map((category, categoryIndex) => (
              <div key={category.id} className="space-y-12">
                <div className="border-l-4 border-industrial-safety-orange pl-6">
                  <h2 className="text-3xl font-bold text-industrial-carbon dark:text-white md:text-4xl">
                    {category.name[locale]}
                  </h2>
                </div>

                <div className="space-y-16">
                  {category.applications.map((application, appIndex) => {
                    const isEven = appIndex % 2 === 0;

                    return (
                      <div
                        key={application.id}
                        className={`grid gap-12 lg:grid-cols-2 ${
                          isEven ? '' : 'lg:grid-flow-dense'
                        }`}
                      >
                        <div className={`flex flex-col justify-center ${isEven ? '' : 'lg:col-start-2'}`}>
                          <h3 className="text-2xl font-bold text-industrial-carbon dark:text-white">
                            {application.name[locale]}
                          </h3>
                          <p className="mt-6 text-lg leading-relaxed text-industrial-muted">
                            {application.description[locale]}
                          </p>
                        </div>

                        <div className={`${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                          <div className="aspect-video overflow-hidden border border-industrial-border bg-industrial-lab-white">
                            <div className="relative h-full w-full">
                              <Image
                                src={application.image}
                                alt={application.name[locale]}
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

                {categoryIndex < productCategories.length - 1 && (
                  <div className="border-t border-industrial-border pt-8" />
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
