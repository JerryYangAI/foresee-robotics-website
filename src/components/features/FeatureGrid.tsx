'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { features } from '@/data/features';
import * as Icons from 'lucide-react';

interface FeatureGridProps {
  locale?: 'en' | 'zh';
}

export function FeatureGrid({ locale = 'en' }: FeatureGridProps) {
  const items = features[locale];

  const content = {
    en: {
      title: 'Why Choose Foresee',
      subtitle: 'Advanced technology meets practical innovation',
    },
    zh: {
      title: '为什么选择知来',
      subtitle: '先进技术与实用创新的完美结合',
    },
  };

  const t = content[locale];

  return (
    <Section className="bg-white dark:bg-brand-black">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-blue dark:text-brand-amber md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((feature, index) => {
          const IconComponent = Icons[feature.icon as keyof typeof Icons] as any;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue dark:bg-brand-amber/10 dark:text-brand-amber">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
