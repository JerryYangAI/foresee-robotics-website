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
      <TechnicalDivider section="01" label={locale === 'en' ? 'CAPABILITIES' : '核心能力'} />
      <FeatureGrid locale={locale} />
      <TechnicalDivider section="02" label={locale === 'en' ? 'APPLICATIONS' : '应用案例'} />
      <UseCases locale={locale} />
      <TechnicalDivider section="03" label={locale === 'en' ? 'TRUSTED BY' : '客户信赖'} />
      <TrustedBy locale={locale} />
    </>
  );
}
