'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { useCases } from '@/data/usecases';

interface UseCasesProps {
  locale?: 'en' | 'zh';
}

export function UseCases({ locale = 'en' }: UseCasesProps) {
  const items = useCases[locale];

  const content = {
    en: {
      title: 'Industry Applications',
      subtitle: 'Transforming industries with intelligent automation',
    },
    zh: {
      title: '行业应用',
      subtitle: '用智能自动化改变行业',
    },
  };

  const t = content[locale];

  return (
    <Section className="bg-gray-50 dark:bg-brand-black/50">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-blue dark:text-brand-amber md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((useCase, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card hover className="h-full overflow-hidden p-0">
              <div className="aspect-video bg-gradient-to-br from-brand-blue to-brand-amber" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {useCase.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
