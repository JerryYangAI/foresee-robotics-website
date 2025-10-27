'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Wordmark } from '@/components/brand/Wordmark';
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
    { icon: Mail, href: 'mailto:contact@foresee-robotics.com', label: 'Email' },
  ];

  const mission = locale === 'en' 
    ? 'Leading the revolution in embodied artificial intelligence. We develop cutting-edge robotics solutions that bridge the gap between AI and the physical world.'
    : '引领具身人工智能革命。我们开发前沿的机器人解决方案，连接人工智能与物理世界。';

  return (
    <footer className="bg-brand-deep text-brand-silver">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="Foresee Logo" 
                width={48} 
                height={48}
                className="h-12 w-auto"
              />
              <Wordmark locale={locale} className="text-brand-silver" />
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed opacity-90">
              {mission}
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-amber">
              {locale === 'en' 
                ? 'Foresee the Future, Act with Intelligence' 
                : '预见未来，智行当下'}
            </p>

            <div className="mt-8 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-brand-amber hover:text-brand-deep"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-3">
              {Object.entries(links).map(([key, section]) => (
                <div key={key}>
                  <h3 className="mb-4 font-semibold text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm opacity-80 transition-all hover:opacity-100 hover:text-brand-amber"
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

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm opacity-70 sm:flex-row">
            <p>
              {locale === 'en'
                ? `© ${year} Foresee Embodied Intelligence Co., Ltd. All rights reserved.`
                : `© ${year} 知来具身智能科技有限公司 版权所有`}
            </p>
            <div className="flex gap-6">
              <Link 
                href="/privacy" 
                className="transition-opacity hover:opacity-100 hover:text-brand-amber"
              >
                {locale === 'en' ? 'Privacy Policy' : '隐私政策'}
              </Link>
              <Link 
                href="/terms" 
                className="transition-opacity hover:opacity-100 hover:text-brand-amber"
              >
                {locale === 'en' ? 'Terms of Service' : '服务条款'}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
