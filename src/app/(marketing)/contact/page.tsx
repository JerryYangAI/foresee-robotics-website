'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { ContactForm } from '@/components/forms/ContactForm';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ContactPage() {
  const { i18n } = useTranslation();
  const locale = (i18n.language || 'en') as 'en' | 'zh';

  const content = {
    en: {
      title: 'Contact Us',
      subtitle: 'Get in touch with our team',
      formTitle: 'Send us a message',
      infoTitle: 'Contact Information',
      email: 'Email',
      phone: 'Phone',
      office: 'Office',
      locations: ['Suzhou, China', 'Hangzhou, China', 'Chongqing, China'],
    },
    zh: {
      title: '联系我们',
      subtitle: '与我们的团队取得联系',
      formTitle: '给我们留言',
      infoTitle: '联系信息',
      email: '电子邮箱',
      phone: '电话',
      office: '办公地点',
      locations: ['中国苏州', '中国杭州', '中国重庆'],
    },
  };

  return (
    <>
      <section className="relative overflow-hidden bg-industrial-lab-white py-20 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-industrial-carbon md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-industrial-muted">
              {content[locale].subtitle}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-industrial-carbon md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-2xl font-bold text-industrial-carbon dark:text-white">
                {content[locale].formTitle}
              </h2>
              <ContactForm locale={locale} />
            </div>

            <div>
              <h2 className="mb-6 text-2xl font-bold text-industrial-carbon dark:text-white">
                {content[locale].infoTitle}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 border border-industrial-border bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center border border-industrial-border text-industrial-muted dark:border-gray-700">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-industrial-carbon dark:text-white">
                      {content[locale].email}
                    </h3>
                    <div className="mt-1 space-y-1 text-industrial-muted font-mono text-sm">
                      <p>xiongxiao@foreseerobotics.com</p>
                      <p>jianglang@foreseerobotics.com</p>
                      <p>xujiayi@foreseerobotics.com</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-industrial-border bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center border border-industrial-border text-industrial-muted dark:border-gray-700">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-industrial-carbon dark:text-white">
                      {content[locale].phone}
                    </h3>
                    <p className="mt-1 text-industrial-muted font-mono text-sm">
                      185 2345 8776 {locale === 'zh' ? '熊先生' : 'Mr. Xiong'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border border-industrial-border bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center border border-industrial-border text-industrial-muted dark:border-gray-700">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-industrial-carbon dark:text-white">
                      {content[locale].office}
                    </h3>
                    <div className="mt-1 space-y-1 text-industrial-muted">
                      {content[locale].locations.map((location, index) => (
                        <p key={index}>{location}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
