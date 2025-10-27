import React from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      title: 'The Future of Embodied AI',
      excerpt: 'Exploring how embodied intelligence is reshaping the robotics landscape.',
      date: '2025-01-15',
      readTime: '5 min read',
      category: 'Industry Insights',
    },
    {
      title: 'Manufacturing Automation Case Study',
      excerpt: 'How we helped a leading manufacturer reduce costs by 40%.',
      date: '2025-01-10',
      readTime: '8 min read',
      category: 'Case Studies',
    },
    {
      title: 'AI Safety in Physical Systems',
      excerpt: 'Our approach to ensuring safe and reliable autonomous operations.',
      date: '2025-01-05',
      readTime: '6 min read',
      category: 'Technology',
    },
  ];

  return (
    <>
      <Section className="bg-gradient-to-b from-white to-gray-50 dark:from-brand-black dark:to-brand-black/50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-blue dark:text-brand-amber md:text-5xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Insights and updates from the world of embodied AI
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Card key={index} hover className="flex flex-col">
              <div className="aspect-video rounded-lg bg-gradient-to-br from-brand-blue to-brand-amber" />
              <div className="mt-4 flex-1">
                <Badge variant="outline">{post.category}</Badge>
                <h3 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
