import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { FeatureGrid } from '@/components/features/FeatureGrid';
import { UseCases } from '@/components/sections/UseCases';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { CTA } from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Hero locale="en" />
      <FeatureGrid locale="en" />
      <UseCases locale="en" />
      <CaseStudies locale="en" />
      <CTA locale="en" />
    </>
  );
}
