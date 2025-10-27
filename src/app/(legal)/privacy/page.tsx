import React from 'react';
import { Section } from '@/components/ui/Section';

export default function PrivacyPage() {
  return (
    <Section>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber">Privacy Policy</h1>
        <p className="text-gray-600 dark:text-gray-400">Last updated: January 2025</p>

        <h2>1. Information We Collect</h2>
        <p>
          We collect information that you provide directly to us, including when you create an account,
          submit inquiries, or communicate with us.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          We use the information we collect to provide, maintain, and improve our services, to communicate
          with you, and to comply with legal obligations.
        </p>

        <h2>3. Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to protect the security of your
          personal information.
        </p>

        <h2>4. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at privacy@foresee-ai.com
        </p>
      </div>
    </Section>
  );
}
