import React from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Bot, Building2, Heart, Sprout } from 'lucide-react';

export default function SolutionsPage() {
  const solutions = [
    {
      icon: Building2,
      title: 'Manufacturing Solutions',
      description: 'Intelligent automation for production lines with adaptive quality control and predictive maintenance.',
      features: ['Quality Control', 'Predictive Maintenance', 'Automated Assembly'],
    },
    {
      icon: Bot,
      title: 'Logistics & Warehousing',
      description: 'Autonomous systems for efficient warehouse management and delivery optimization.',
      features: ['Inventory Management', 'Order Fulfillment', 'Last-Mile Delivery'],
    },
    {
      icon: Heart,
      title: 'Healthcare Robotics',
      description: 'AI-powered assistive robots for patient care, rehabilitation, and medical support.',
      features: ['Patient Assistance', 'Rehabilitation Support', 'Medical Transport'],
    },
    {
      icon: Sprout,
      title: 'Smart Agriculture',
      description: 'Autonomous farming solutions with precision monitoring and harvesting capabilities.',
      features: ['Crop Monitoring', 'Automated Harvesting', 'Soil Analysis'],
    },
  ];

  return (
    <>
      <Section className="bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
            Our Solutions
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Comprehensive embodied AI solutions for every industry
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <Card key={index} hover>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue dark:bg-brand-amber/10 dark:text-brand-amber">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
                  {solution.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {solution.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {solution.features.map((feature, i) => (
                    <Badge key={i} variant="outline">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>
    </>
  );
}
