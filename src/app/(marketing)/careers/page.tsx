'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { jobs } from '@/data/jobs';
import { MapPin, Briefcase, ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function CareersPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  const content = {
    en: {
      title: 'Join Our Team',
      subtitle: 'Build the future of embodied intelligence',
      applyNow: 'Apply Now',
      recruitmentEmail: 'Recruitment Email',
      responsibilities: 'Responsibilities',
      requirements: 'Requirements',
      otherRequirements: 'Other Requirements',
    },
    zh: {
      title: '加入我们的团队',
      subtitle: '共建具身智能的未来',
      applyNow: '立即申请',
      recruitmentEmail: '招聘邮箱',
      responsibilities: '工作内容',
      requirements: '任职要求',
      otherRequirements: '其他要求',
    },
  };

  return (
    <>
      <section className="relative overflow-hidden bg-industrial-lab-white py-20 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-industrial-carbon md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-industrial-muted">
              {content[locale].subtitle}
            </p>
            <div className="mx-auto mt-8 inline-flex items-center gap-3 border border-industrial-border bg-white px-6 py-4">
              <div className="flex h-10 w-10 items-center justify-center border border-industrial-border text-industrial-muted">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
                  {content[locale].recruitmentEmail}
                </p>
                <a 
                  href="mailto:liuhuan@foreseerobotics.com"
                  className="font-mono text-sm text-industrial-safety-orange transition-colors hover:text-orange-600"
                >
                  liuhuan@foreseerobotics.com
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-industrial-carbon md:py-32">
        <Container>
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group relative overflow-hidden border border-industrial-border bg-white p-8 transition-colors hover:border-industrial-carbon dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-industrial-carbon dark:text-white">
                      {job.title[locale]}
                    </h3>
                    
                    <div className="mt-4 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 border border-industrial-safety-orange px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-industrial-safety-orange">
                        <Briefcase size={14} />
                        {job.department[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 border border-industrial-border px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
                        <MapPin size={14} />
                        {job.location[locale]}
                      </span>
                      <span className="border border-industrial-border px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-industrial-muted">
                        {job.type[locale]}
                      </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-industrial-muted">
                      {job.description[locale]}
                    </p>

                    {job.responsibilities && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-industrial-carbon dark:text-white">
                          {content[locale].responsibilities}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.responsibilities[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-industrial-muted">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-industrial-safety-orange" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.requirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-industrial-carbon dark:text-white">
                          {content[locale].requirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.requirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-industrial-muted">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-industrial-safety-orange" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.otherRequirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-industrial-carbon dark:text-white">
                          {content[locale].otherRequirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.otherRequirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-industrial-muted">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-industrial-safety-orange" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-2 whitespace-nowrap bg-industrial-safety-orange px-6 py-3 font-mono text-xs tracking-widest uppercase text-white transition-all hover:bg-orange-600"
                  >
                    {content[locale].applyNow}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-industrial-safety-orange transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
