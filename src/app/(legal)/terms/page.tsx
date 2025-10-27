import React from 'react';
import { Section } from '@/components/ui/Section';

export default function TermsPage() {
  return (
    <Section>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber">Terms of Service</h1>
        <p className="text-gray-600 dark:text-gray-400">Last updated: January 2025</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using this website, you accept and agree to be bound by the terms and provision
          of this agreement.
        </p>

        <h2>2. Use License</h2>
        <p>
          Permission is granted to temporarily access the materials on Foresee Embodied Intelligence's
          website for personal, non-commercial transitory viewing only.
        </p>

        <h2>3. Disclaimer</h2>
        <p>
          The materials on Foresee Embodied Intelligence's website are provided on an 'as is' basis.
          We make no warranties, expressed or implied.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions about the Terms of Service should be sent to us at legal@foresee-ai.com
        </p>
      </div>
    </Section>
  );
}
