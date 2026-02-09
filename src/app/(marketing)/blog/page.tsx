'use client';

import React from 'react';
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
      <section className="relative overflow-hidden" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // BLOG</div>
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

      <section className="relative" style={{ background: '#05070A', paddingTop: '150px', paddingBottom: '150px' }}>
        <div className="absolute top-8 left-8 hud-readout hidden md:block">SECTION // ARTICLES</div>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <div
                key={index}
                className="group overflow-hidden border-[0.5px] border-white/[0.125] bg-[rgba(10,10,10,0.7)] backdrop-blur-[25px] transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
              >
                <div className="aspect-video w-full bg-gradient-to-br from-space-black/5 to-space-cold-blue/5" />
                <div className="p-6">
                  <div className="mb-3 inline-block border-[0.5px] border-space-cold-blue px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-space-cold-blue">
                    {post.category[locale]}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-3 text-space-body">
                    {post.excerpt[locale]}
                  </p>
                  <div className="mt-4 flex items-center gap-4 font-mono text-xs text-space-secondary">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>
                  <button className="mt-4 font-mono text-xs tracking-widest uppercase text-space-cold-blue transition-all duration-300 hover:text-space-cold-blue">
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
