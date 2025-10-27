import React from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { IntelligenceLine } from '@/components/animations/IntelligenceLine';

export default function AboutPage() {
  return (
    <>
      <Section className="bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
            About Foresee
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Leading the revolution in embodied artificial intelligence
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <IntelligenceLine />
        </div>
      </Section>

      <Section>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold text-brand-blue dark:text-brand-amber">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400">
            At Foresee Embodied Intelligence, we are pioneering the future of AI by creating 
            intelligent systems that don't just think, but act in the physical world. Our embodied 
            AI solutions bridge the gap between digital intelligence and physical capability.
          </p>
          
          <h2 className="mt-12 text-3xl font-bold text-brand-blue dark:text-brand-amber">Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We envision a future where intelligent machines work seamlessly alongside humans, 
            enhancing productivity, safety, and quality of life across all industries.
          </p>
        </div>
      </Section>
    </>
  );
}
