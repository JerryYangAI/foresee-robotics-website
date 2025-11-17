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
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              {content[locale].subtitle}
            </p>
            <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-6 py-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {content[locale].recruitmentEmail}
                </p>
                <a 
                  href="mailto:liuhuan@foreseerobotics.com"
                  className="text-base font-semibold text-brand-deep transition-colors hover:text-brand-blue dark:text-brand-amber dark:hover:text-brand-amber/80"
                >
                  liuhuan@foreseerobotics.com
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-sm transition-all duration-300 hover:shadow-xl dark:border-gray-800 dark:from-gray-900 dark:to-gray-900/50"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {job.title[locale]}
                    </h3>
                    
                    <div className="mt-4 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-deep/10 px-3 py-1 text-sm font-medium text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                        <Briefcase size={14} />
                        {job.department[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                        <MapPin size={14} />
                        {job.location[locale]}
                      </span>
                      <span className="rounded-full border border-gray-300 px-3 py-1 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">
                        {job.type[locale]}
                      </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
                      {job.description[locale]}
                    </p>

                    {job.responsibilities && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {content[locale].responsibilities}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.responsibilities[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-deep dark:bg-brand-amber" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.requirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {content[locale].requirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.requirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-deep dark:bg-brand-amber" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.otherRequirements && (
                      <div className="mt-6">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {content[locale].otherRequirements}
                        </h4>
                        <ul className="mt-3 space-y-2">
                          {job.otherRequirements[locale].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-deep dark:bg-brand-amber" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-brand-deep px-6 py-3 text-base font-semibold text-white transition-all hover:bg-brand-blue hover:shadow-lg dark:bg-brand-amber dark:text-brand-deep dark:hover:bg-brand-amber/90"
                  >
                    {content[locale].applyNow}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-gradient-to-r from-brand-deep to-brand-amber transition-all duration-300 group-hover:w-full dark:from-brand-amber dark:to-brand-deep" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
