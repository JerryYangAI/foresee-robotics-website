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
    ? 'Leading the revolution in embodied artificial intelligence. We develop cutting-edge robotics solutions that bridge the gap between AI and the physical world.'
    : '引领具身人工智能革命。我们开发前沿的机器人解决方案，连接人工智能与物理世界。';

  return (
    <footer className="text-space-body border-t border-white/[0.08]" style={{ background: '#05070A' }}>
      <Container style={{ paddingTop: '150px', paddingBottom: '80px' }}>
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
            <p className="mt-6 max-w-md text-sm leading-relaxed text-space-body opacity-90">
              {mission}
            </p>
            <p className="mt-4 font-mono text-xs tracking-widest uppercase text-space-cold-blue">
              {locale === 'en' 
                ? 'FORESEE THE FUTURE, ACT WITH INTELLIGENCE' 
                : '预见未来，智行当下'}
            </p>

            <div className="mt-8 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center border-[0.5px] border-white/[0.125] text-space-secondary transition-all duration-300 hover:border-space-cold-blue hover:text-space-cold-blue hover:shadow-[0_0_5px_rgba(0,122,255,0.25)]"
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
                  <h3 className="mb-4 font-mono text-xs tracking-widest uppercase text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-space-secondary transition-all duration-300 hover:text-space-cold-blue"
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

        <div className="mt-16 border-t border-white/[0.08] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-space-secondary sm:flex-row">
            <p className="font-mono text-[10px] tracking-wide">
              {locale === 'en'
                ? `© ${year} FORESEE EMBODIED INTELLIGENCE CO., LTD. ALL RIGHTS RESERVED.`
                : `© ${year} 知来具身智能科技有限公司 版权所有`}
            </p>
            <div className="flex gap-6 font-mono text-[10px] tracking-wide uppercase">
              <Link 
                href="/privacy" 
                className="transition-all duration-300 hover:text-space-cold-blue"
              >
                {locale === 'en' ? 'PRIVACY' : '隐私政策'}
              </Link>
              <Link 
                href="/terms" 
                className="transition-all duration-300 hover:text-space-cold-blue"
              >
                {locale === 'en' ? 'TERMS' : '服务条款'}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
