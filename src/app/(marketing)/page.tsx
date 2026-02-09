'use client';

import React from 'react';
import { Hero } from '@/components/hero/Hero';
import { FeatureGrid } from '@/components/features/FeatureGrid';
import { UseCases } from '@/components/sections/UseCases';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { TechnicalDivider } from '@/components/ui/CrosshairDivider';
import { useTranslation } from 'react-i18next';

export default function HomePage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  return (
    <>
      <Hero locale={locale} />
      <TechnicalDivider />
      <FeatureGrid locale={locale} />
      <TechnicalDivider />
      <UseCases locale={locale} />
      <TechnicalDivider />
      <TrustedBy locale={locale} />
    </>
  );
}
