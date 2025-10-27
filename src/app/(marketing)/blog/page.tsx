import React from 'react';
import { Container } from '@/components/ui/Container';
import { Calendar, Clock } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      title: {
        en: 'The Future of Embodied AI',
        zh: '具身智能的未来',
      },
      excerpt: {
        en: 'Exploring how embodied intelligence is reshaping the robotics landscape',
        zh: '探索具身智能如何重塑机器人技术格局',
      },
      date: '2025-01-15',
      readTime: '5 min read',
      category: { en: 'Industry Insights', zh: '行业洞察' },
    },
    {
      title: {
        en: 'Manufacturing Automation Case Study',
        zh: '制造自动化案例研究',
      },
      excerpt: {
        en: 'How we helped a leading automotive manufacturer achieve 900%+ YoY growth',
        zh: '我们如何帮助领先汽车制造商实现900%+的同比增长',
      },
      date: '2025-01-10',
      readTime: '8 min read',
      category: { en: 'Case Studies', zh: '案例研究' },
    },
    {
      title: {
        en: 'AI Safety in Physical Systems',
        zh: '物理系统中的AI安全',
      },
      excerpt: {
        en: 'Our approach to ensuring safe and reliable autonomous operations',
        zh: '我们确保安全可靠自主操作的方法',
      },
      date: '2025-01-05',
      readTime: '6 min read',
      category: { en: 'Technology', zh: '技术' },
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              <span className="block">Blog</span>
              <span className="mt-2 block text-gray-600 dark:text-gray-400">
                博客
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              Insights and updates from the world of embodied AI
              <br />
              来自具身智能世界的见解和更新
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="aspect-video bg-gradient-to-br from-brand-deep to-brand-amber" />
                <div className="p-6">
                  <div className="inline-block rounded-full border border-gray-300 px-3 py-1 text-sm font-medium text-gray-700 dark:border-gray-700 dark:text-gray-300">
                    {post.category.en} / {post.category.zh}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                    {post.title.en}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {post.title.zh}
                  </p>
                  <p className="mt-3 text-gray-600 dark:text-gray-400">
                    {post.excerpt.en}
                  </p>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {post.excerpt.zh}
                  </p>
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
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
