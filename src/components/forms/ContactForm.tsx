'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  locale?: 'en' | 'zh';
}

export function ContactForm({ locale = 'en' }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const content = {
    en: {
      title: 'Get in Touch',
      name: 'Name',
      email: 'Email',
      company: 'Company',
      phone: 'Phone',
      message: 'Message',
      submit: 'Send Message',
      success: 'Message sent successfully!',
    },
    zh: {
      title: '联系我们',
      name: '姓名',
      email: '邮箱',
      company: '公司',
      phone: '电话',
      message: '留言',
      submit: '发送消息',
      success: '消息发送成功！',
    },
  };

  const t = content[locale];

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    alert(t.success);
    reset();
  };

  return (
    <Card>
      <h2 className="mb-6 text-2xl font-bold text-brand-blue dark:text-brand-amber">
        {t.title}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            {t.name} *
          </label>
          <input
            {...register('name')}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-brand-blue focus:outline-none dark:border-gray-700 dark:bg-brand-black dark:text-white dark:focus:border-brand-amber"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            {t.email} *
          </label>
          <input
            {...register('email')}
            type="email"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-brand-blue focus:outline-none dark:border-gray-700 dark:bg-brand-black dark:text-white dark:focus:border-brand-amber"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            {t.company}
          </label>
          <input
            {...register('company')}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-brand-blue focus:outline-none dark:border-gray-700 dark:bg-brand-black dark:text-white dark:focus:border-brand-amber"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            {t.phone}
          </label>
          <input
            {...register('phone')}
            type="tel"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-brand-blue focus:outline-none dark:border-gray-700 dark:bg-brand-black dark:text-white dark:focus:border-brand-amber"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            {t.message} *
          </label>
          <textarea
            {...register('message')}
            rows={5}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-brand-blue focus:outline-none dark:border-gray-700 dark:bg-brand-black dark:text-white dark:focus:border-brand-amber"
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? '...' : t.submit}
        </Button>
      </form>
    </Card>
  );
}
