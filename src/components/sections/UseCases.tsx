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
    <section className="relative overflow-hidden bg-industrial-lab-white py-20 md:py-32">
      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
              {locale === 'en' ? '// APPLICATIONS' : '// 应用场景'}
            </span>
          </div>
          <h2 className="text-3xl font-bold text-industrial-carbon md:text-4xl tracking-tight">
            {locale === 'en' ? 'Use Cases' : '应用案例'}
          </h2>
          <p className="mt-4 text-lg text-industrial-muted">
            {locale === 'en' 
              ? 'Proven solutions across automotive manufacturing'
              : '汽车制造领域的成熟解决方案'}
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <div
              key={useCase.id}
              className="group relative border border-[#E2E8F0] bg-transparent p-8 transition-colors duration-200 hover:border-industrial-laser-blue dark:border-industrial-border-dark dark:hover:border-industrial-laser-blue"
            >
              {/* Top-left corner block (10x10px) */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-industrial-border group-hover:bg-industrial-laser-blue transition-colors" />

              {/* Top-right serial number */}
              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-industrial-muted">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Content */}
              <div className="relative z-10 mt-2">
                <h3 className="text-xl font-bold text-industrial-carbon md:text-2xl tracking-tight dark:text-white">
                  {useCase.title[locale]}
                </h3>
                <p className="mt-4 leading-relaxed text-industrial-muted">
                  {useCase.description[locale]}
                </p>

                <Link
                  href={`/solutions#${useCase.anchor}`}
                  className="group/link mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-industrial-carbon transition-colors hover:text-industrial-laser-blue dark:text-white dark:hover:text-industrial-laser-blue"
                >
                  <span className="text-industrial-border">[</span>
                  {locale === 'en' ? 'VIEW SOLUTION' : '查看方案'}
                  <span className="text-industrial-border">]</span>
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
