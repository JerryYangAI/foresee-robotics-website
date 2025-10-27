import React from 'react';
import { Container } from '@/components/ui/Container';
import { jobs } from '@/data/jobs';
import { MapPin, Briefcase, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              <span className="block">Join Our Team</span>
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                加入我们的团队
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Build the future of embodied intelligence / 共建具身智能的未来
            </p>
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
                      {job.title.en}
                    </h3>
                    <p className="mt-1 text-xl text-gray-700 dark:text-gray-300">
                      {job.title.zh}
                    </p>
                    
                    <div className="mt-4 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-deep/10 px-3 py-1 text-sm font-medium text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                        <Briefcase size={14} />
                        {job.department.en} / {job.department.zh}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                        <MapPin size={14} />
                        {job.location.en}
                      </span>
                      <span className="rounded-full border border-gray-300 px-3 py-1 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">
                        {job.type.en}
                      </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
                      {job.description.en}
                    </p>
                    <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                      {job.description.zh}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="group/link inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-brand-deep px-6 py-3 text-base font-semibold text-white transition-all hover:bg-brand-blue hover:shadow-lg dark:bg-brand-amber dark:text-brand-deep dark:hover:bg-brand-amber/90"
                  >
                    Apply Now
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
