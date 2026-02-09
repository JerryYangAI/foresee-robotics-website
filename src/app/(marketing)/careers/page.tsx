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
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // CAREERS</div>
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-space-body">
              {content[locale].subtitle}
            </p>
            <div className="mx-auto mt-8 inline-flex items-center gap-3 border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] px-6 py-4">
              <div className="flex h-10 w-10 items-center justify-center border-[0.5px] border-white/[0.125] text-space-secondary">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                  {content[locale].recruitmentEmail}
                </p>
                <a 
                  href="mailto:liuhuan@foreseerobotics.com"
                  className="font-mono text-sm text-space-cold-blue transition-all duration-300 hover:text-space-cold-blue"
                >
                  liuhuan@foreseerobotics.com
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // OPENINGS</div>
        <Container>
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group relative overflow-hidden border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] p-8 transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white">
                      {job.title[locale]}
                    </h3>
                    
                    <div className="mt-4 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 border-[0.5px] border-space-cold-blue px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-space-cold-blue">
                        <Briefcase size={14} />
                        {job.department[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 border-[0.5px] border-white/[0.125] px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                        <MapPin size={14} />
                        {job.location[locale]}
                      </span>
                      <span className="border-[0.5px] border-white/[0.125] px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-space-secondary">
                        {job.type[locale]}
                      </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-space-body">
                      {job.description[locale]}
                    </p>

                    {job.responsibilities && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-white">
                          {content[locale].responsibilities}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.responsibilities[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-space-body">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-space-cold-blue" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.requirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-white">
                          {content[locale].requirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.requirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-space-body">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-space-cold-blue" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.otherRequirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-white">
                          {content[locale].otherRequirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.otherRequirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-space-body">
                              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 bg-space-cold-blue" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-2 whitespace-nowrap bg-space-cold-blue px-6 py-3 font-mono text-xs tracking-widest uppercase text-white transition-all duration-300 hover:bg-[#0066DD]"
                  >
                    {content[locale].applyNow}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-space-cold-blue transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
