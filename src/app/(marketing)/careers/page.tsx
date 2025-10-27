import React from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { jobs } from '@/data/jobs';
import { MapPin, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
  const jobList = jobs.en;

  return (
    <>
      <Section className="bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
            Join Our Team
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Build the future of embodied intelligence with us
          </p>
        </div>
      </Section>

      <Section>
        <div className="space-y-6">
          {jobList.map((job) => (
            <Card key={job.id} hover>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {job.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Badge variant="secondary">
                      <Briefcase className="mr-1 h-3 w-3" />
                      {job.department}
                    </Badge>
                    <Badge variant="secondary">
                      <MapPin className="mr-1 h-3 w-3" />
                      {job.location}
                    </Badge>
                    <Badge variant="outline">{job.type}</Badge>
                  </div>
                </div>
                <Link href="/contact">
                  <Button variant="primary">Apply Now</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
