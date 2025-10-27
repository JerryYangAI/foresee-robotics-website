'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCases } from '@/data/useCases';
import { Container } from '@/components/ui/Container';

interface UseCasesProps {
  locale?: 'en' | 'zh';
}

export function UseCases({ locale = 'en' }: UseCasesProps) {
  return (
    <section className="relative overflow-hidden bg-white py-20 dark:bg-brand-black md:py-32">
      <Container>
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl"
          >
            Use Cases
            <span className="mt-1 block text-gray-600 dark:text-gray-400">
              应用案例
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-lg text-gray-600 dark:text-gray-400"
          >
            Proven solutions across automotive manufacturing
            <br />
            汽车制造领域的成熟解决方案
          </motion.p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-sm transition-all duration-300 hover:shadow-xl dark:border-gray-800 dark:from-gray-900 dark:to-gray-900/50"
            >
              {/* Background gradient lines */}
              <div className="pointer-events-none absolute inset-0 opacity-30">
                <svg
                  className="h-full w-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id={`gradient-${useCase.id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="var(--brand-deep)"
                        stopOpacity="0.1"
                      />
                      <stop
                        offset="100%"
                        stopColor="var(--brand-amber)"
                        stopOpacity="0.2"
                      />
                    </linearGradient>
                  </defs>
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="100%"
                    stroke={`url(#gradient-${useCase.id})`}
                    strokeWidth="2"
                    className="transition-all duration-300 group-hover:stroke-[3]"
                  />
                  <line
                    x1="20%"
                    y1="0"
                    x2="100%"
                    y2="80%"
                    stroke={`url(#gradient-${useCase.id})`}
                    strokeWidth="1"
                    opacity="0.5"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                  {useCase.title.en}
                </h3>
                <p className="mt-1 text-lg font-semibold text-gray-700 dark:text-gray-300">
                  {useCase.title.zh}
                </p>
                <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
                  {useCase.description.en}
                </p>
                <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                  {useCase.description.zh}
                </p>

                <Link
                  href={`/solutions#${useCase.anchor}`}
                  className="group/link mt-6 inline-flex items-center gap-2 text-brand-deep font-semibold transition-colors hover:text-brand-amber dark:text-brand-amber dark:hover:text-brand-deep"
                >
                  View Solution
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>
              </div>

              {/* Accent line on hover */}
              <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r from-brand-deep to-brand-amber transition-all duration-300 group-hover:w-full dark:from-brand-amber dark:to-brand-deep" />
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Background decorative grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
    </section>
  );
}
