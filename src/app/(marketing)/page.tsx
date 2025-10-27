import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { FeatureGrid } from '@/components/features/FeatureGrid';

export default function HomePage() {
  return (
    <>
      <Hero locale="en" />
      <FeatureGrid locale="en" />
    </>
  );
}
