import React from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
  const products = [
    {
      name: 'Foresee Bot Pro',
      category: 'Industrial Robot',
      description: 'Advanced autonomous robot for manufacturing and warehouse environments.',
      specs: ['Payload: 50kg', 'Runtime: 12h', 'AI Processing: Edge TPU'],
    },
    {
      name: 'Foresee Vision',
      category: 'Computer Vision System',
      description: 'Real-time visual perception system with advanced object recognition.',
      specs: ['4K Resolution', 'Real-time Processing', 'Multi-camera Support'],
    },
    {
      name: 'Foresee Mind',
      category: 'AI Platform',
      description: 'Cloud-based AI platform for training and deploying embodied intelligence.',
      specs: ['Cloud Training', 'Model Deployment', 'Analytics Dashboard'],
    },
  ];

  return (
    <>
      <Section className="bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Cutting-edge embodied AI products for the modern world
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          {products.map((product, index) => (
            <Card key={index} hover className="flex flex-col">
              <div className="aspect-video rounded-lg bg-gradient-to-br from-brand-blue to-brand-amber" />
              <div className="mt-4 flex-1">
                <p className="text-sm font-semibold text-brand-blue dark:text-brand-amber">
                  {product.category}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {product.description}
                </p>
                <ul className="mt-4 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  {product.specs.map((spec, i) => (
                    <li key={i}>• {spec}</li>
                  ))}
                </ul>
              </div>
              <Link href="/contact" className="mt-6">
                <Button variant="outline" className="w-full">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
