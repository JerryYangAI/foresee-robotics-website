'use client';

import { useLocale } from '@/app/providers';
import { Hero } from '@/components/hero/Hero';
import { FeatureGrid } from '@/components/features/FeatureGrid';
import { UseCases } from '@/components/sections/UseCases';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { CTA } from '@/components/sections/CTA';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
