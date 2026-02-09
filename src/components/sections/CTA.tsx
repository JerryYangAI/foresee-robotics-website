'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { ArrowRight } from 'lucide-react';

interface CTAProps {
  locale?: 'en' | 'zh';
}

export function CTA({ locale = 'en' }: CTAProps) {
  const content = {
    en: {
      title: 'Ready to Transform Your Business?',
      subtitle: 'Join leading companies leveraging embodied AI',
      button: 'Get Started',
    },
    zh: {
      title: '准备好改变您的业务了吗？',
      subtitle: '加入利用具身AI的领先企业',
      button: '立即开始',
    },
  };

  const t = content[locale];

  return (
    <Section className="bg-space-cold-blue">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 text-lg text-white/90">
          {t.subtitle}
        </p>
        <div className="mt-8">
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-space-surface text-white hover:bg-space-surface/90 border border-white/20"
            >
              {t.button}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </Section>
  );
}
