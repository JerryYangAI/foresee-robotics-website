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
    <section className="relative overflow-hidden no-grid" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
      <div className="absolute top-8 left-8 hud-readout hidden md:block">MODULE // APPLICATIONS</div>
      <div className="absolute bottom-8 right-8 hud-readout hidden md:block">CASES: {useCases.length}</div>

      <Container>
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-space-cold-blue">
              {locale === 'en' ? '// APPLICATIONS' : '// 应用场景'}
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
              className="group relative border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-8 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
            >
              <div className="absolute top-0 left-0 w-2.5 h-2.5 bg-white/[0.125] group-hover:bg-space-cold-blue transition-colors duration-300" />

              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-space-secondary">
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
                  className="group/link mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-white transition-all duration-300 hover:text-space-cold-blue"
                >
                  <span className="text-white/20">[</span>
                  {locale === 'en' ? 'VIEW SOLUTION' : '查看方案'}
                  <span className="text-white/20">]</span>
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
