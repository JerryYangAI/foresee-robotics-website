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
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-20 dark:from-brand-black dark:to-brand-black/50 md:py-32">
        <Container>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
              {content[locale].title}
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              {content[locale].subtitle}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 dark:bg-brand-black md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                {content[locale].formTitle}
              </h2>
              <ContactForm locale={locale} />
            </div>

            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                {content[locale].infoTitle}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {content[locale].email}
                    </h3>
                    <div className="mt-1 space-y-1 text-gray-600 dark:text-gray-400">
                      <p>xiongxiao@foreseerobotics.com</p>
                      <p>jianglang@foreseerobotics.com</p>
                      <p>xujiayi@foreseerobotics.com</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {content[locale].phone}
                    </h3>
                    <p className="mt-1 text-gray-600 dark:text-gray-400">
                      185 2345 8776 {locale === 'zh' ? '熊先生' : 'Mr. Xiong'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-deep/10 text-brand-deep dark:bg-brand-amber/10 dark:text-brand-amber">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {content[locale].office}
                    </h3>
                    <div className="mt-1 space-y-1 text-gray-600 dark:text-gray-400">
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
