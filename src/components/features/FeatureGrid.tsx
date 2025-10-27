'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { features } from '@/data/features';
import { Container } from '@/components/ui/Container';

interface FeatureGridProps {
  locale?: 'en' | 'zh';
}

export function FeatureGrid({ locale = 'en' }: FeatureGridProps) {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-20 dark:bg-brand-black/50 md:py-32">
      <Container>
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl"
          >
            Core Capabilities
            <span className="mt-1 block text-gray-600 dark:text-gray-400">
              核心能力
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-lg text-gray-600 dark:text-gray-400"
          >
            Advanced technology meets practical innovation
            <br />
            先进技术与实用创新的完美结合
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="group relative h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
                  {/* Icon */}
                  <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-brand-deep/10 p-3 transition-colors group-hover:bg-brand-deep/20 dark:bg-brand-amber/10 dark:group-hover:bg-brand-amber/20">
                    <IconComponent
                      size={28}
                      className="text-brand-deep dark:text-brand-amber"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                    {feature.title.en}
                  </h3>
                  <p className="mb-3 text-base font-semibold text-gray-700 dark:text-gray-300">
                    {feature.title.zh}
                  </p>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {feature.description.en}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {feature.description.zh}
                  </p>

                  {/* Accent line on hover */}
                  <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r from-brand-deep to-brand-amber transition-all duration-300 group-hover:w-full dark:from-brand-amber dark:to-brand-deep" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>

      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-brand-deep/5 blur-3xl dark:bg-brand-amber/5" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-brand-amber/5 blur-3xl dark:bg-brand-deep/5" />
      </div>
    </section>
  );
}
