'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { Stat } from '@/components/ui/Stat';

interface CaseStudiesProps {
  locale?: 'en' | 'zh';
}

export function CaseStudies({ locale = 'en' }: CaseStudiesProps) {
  const content = {
    en: {
      title: 'Success Stories',
      subtitle: 'Real results from real customers',
      stats: [
        { value: '500+', label: 'Deployed Robots', description: 'Across 20+ industries' },
        { value: '99.9%', label: 'Uptime', description: 'Enterprise-grade reliability' },
        { value: '40%', label: 'Cost Reduction', description: 'Average customer savings' },
        { value: '24/7', label: 'Support', description: 'Global assistance' },
      ],
    },
    zh: {
      title: '成功案例',
      subtitle: '来自真实客户的真实成果',
      stats: [
        { value: '500+', label: '已部署机器人', description: '跨越20+行业' },
        { value: '99.9%', label: '正常运行时间', description: '企业级可靠性' },
        { value: '40%', label: '成本降低', description: '平均客户节省' },
        { value: '24/7', label: '支持', description: '全球援助' },
      ],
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12"
      >
        <Card className="bg-gradient-to-br from-brand-blue to-brand-blue/80 dark:from-brand-amber dark:to-brand-amber/80">
          <div className="grid gap-8 md:grid-cols-4">
            {t.stats.map((stat, index) => (
              <Stat
                key={index}
                value={stat.value}
                label={stat.label}
                description={stat.description}
                className="text-white dark:text-brand-black"
              />
            ))}
          </div>
        </Card>
      </motion.div>
    </Section>
  );
}
