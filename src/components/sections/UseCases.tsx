'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCases } from '@/data/useCases';
import { Container } from '@/components/ui/Container';

interface UseCasesProps {
  locale?: 'en' | 'zh';
}

export function UseCases({ locale = 'en' }: UseCasesProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28" style={{ background: '#111111' }}>
      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-sm font-medium text-space-cold-blue">
              {locale === 'en' ? 'Applications' : '应用场景'}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white md:text-4xl tracking-tight">
            {locale === 'en' ? 'Use Cases' : '应用案例'}
          </h2>
          <p className="mt-4 text-lg text-space-body">
            {locale === 'en' 
              ? 'Proven solutions across automotive manufacturing'
              : '汽车制造领域的成熟解决方案'}
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <div
              key={useCase.id}
              className="group relative border border-white/[0.08] bg-[#1a1a1a] rounded-xl p-8 transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg"
            >
              <div className="absolute top-4 right-4 text-xs font-medium text-space-secondary">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="relative z-10 mt-2">
                <h3 className="text-xl font-bold text-white md:text-2xl tracking-tight">
                  {useCase.title[locale]}
                </h3>
                <p className="mt-4 leading-relaxed text-space-body">
                  {useCase.description[locale]}
                </p>

                <Link
                  href={`/solutions#${useCase.anchor}`}
                  className="group/link mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition-all duration-300 hover:text-space-cold-blue"
                >
                  {locale === 'en' ? 'View Solution' : '查看方案'}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
