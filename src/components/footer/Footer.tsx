'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { footerLinks } from '@/data/nav';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

interface FooterProps {
  locale?: 'en' | 'zh';
}

export function Footer({ locale = 'en' }: FooterProps) {
  const links = footerLinks[locale];
  const year = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:contact@foreseerobotics.com', label: 'Email' },
  ];

  const mission = locale === 'en' 
    ? 'Foresee Robotics integrates deep industry know-how with embodied AI, bringing artificial intelligence from the lab to the world\'s most complex production lines.'
    : 'Foresee Robotics 专注于汽车及零部件的大规模生产场景。我们将深厚的行业 Know-how 与具身人工智能深度融合，将 AI 从实验室带入全球最复杂的生产线。';

  return (
    <footer className="text-space-body border-t border-white/[0.06]" style={{ background: '#141414' }}>
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="知来具身 Foresee Robotics Logo" 
                width={180} 
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-space-body">
              {mission}
            </p>
            <p className="mt-4 text-sm font-medium text-space-cold-blue">
              {locale === 'en' 
                ? 'Foresee the Future, Automate the Present' 
                : '预见未来生产，智行工业当下'}
            </p>

            <div className="mt-8 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-space-secondary transition-all duration-300 hover:border-white/[0.15] hover:text-white hover:bg-white/[0.04]"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-3">
              {Object.entries(links).map(([key, section]) => (
                <div key={key}>
                  <h3 className="mb-4 text-sm font-semibold text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-space-secondary transition-all duration-200 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-space-secondary sm:flex-row">
            <p className="text-xs">
              {locale === 'en'
                ? `© ${year} Foresee Embodied Intelligence Co., Ltd. All rights reserved.`
                : `© ${year} 知来具身智能科技有限公司 版权所有`}
            </p>
            <div className="flex gap-6 text-xs">
              <Link 
                href="/privacy" 
                className="transition-all duration-200 hover:text-white"
              >
                {locale === 'en' ? 'Privacy' : '隐私政策'}
              </Link>
              <Link 
                href="/terms" 
                className="transition-all duration-200 hover:text-white"
              >
                {locale === 'en' ? 'Terms' : '服务条款'}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
