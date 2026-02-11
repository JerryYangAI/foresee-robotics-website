'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Calendar, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function BlogPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  const content = {
    en: {
      title: 'Blog',
      subtitle: 'Insights and updates from the world of embodied AI',
      readMore: 'Read More',
    },
    zh: {
      title: '博客',
      subtitle: '来自具身智能世界的见解和更新',
      readMore: '阅读更多',
    },
  };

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
      image: '/images/blog-embodied-ai-future.png',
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
      image: '/images/blog-manufacturing-automation.png',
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
      image: '/images/blog-ai-safety.png',
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-28" style={{ background: '#111111' }}>
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-space-body">
              {content[locale].subtitle}
            </p>
          </div>
        </Container>
      </section>

      <section className="relative py-20 md:py-28" style={{ background: '#111111' }}>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <div
                key={index}
                className="group overflow-hidden border border-white/[0.08] bg-[#1a1a1a] rounded-xl transition-all duration-300 hover:border-white/[0.15] hover:shadow-lg"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 inline-block rounded-full border border-space-cold-blue/30 bg-space-cold-blue/5 px-3 py-1 text-xs font-medium text-space-cold-blue">
                    {post.category[locale]}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-3 text-space-body">
                    {post.excerpt[locale]}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-space-secondary">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>
                  <button className="mt-4 text-sm font-medium text-space-cold-blue transition-all duration-300 hover:text-white">
                    {content[locale].readMore} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
