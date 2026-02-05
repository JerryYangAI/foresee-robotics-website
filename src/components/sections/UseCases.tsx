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
              className="group relative border border-industrial-border bg-white p-8 transition-all duration-300 hover:border-industrial-safety-orange"
            >
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-industrial-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Index number */}
              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-industrial-border">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-industrial-carbon md:text-2xl tracking-tight">
                  {useCase.title[locale]}
                </h3>
                <p className="mt-4 leading-relaxed text-industrial-muted">
                  {useCase.description[locale]}
                </p>

                <Link
                  href={`/solutions#${useCase.anchor}`}
                  className="group/link mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-industrial-carbon transition-colors hover:text-industrial-safety-orange"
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

              {/* Bottom accent line on hover */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-industrial-safety-orange transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
