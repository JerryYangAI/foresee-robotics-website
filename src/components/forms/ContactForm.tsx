'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  locale?: 'en' | 'zh';
}

const content = {
  en: {
    name: 'Name',
    namePlaceholder: 'John Doe',
    email: 'Email',
    emailPlaceholder: 'john@example.com',
    company: 'Company',
    companyPlaceholder: 'Acme Corp',
    message: 'Message',
    messagePlaceholder: 'Tell us about your project...',
    submit: 'Send Message',
    sending: 'Sending...',
    success: 'Message sent successfully! We\'ll get back to you soon.',
  },
  zh: {
    name: '姓名',
    namePlaceholder: '张三',
    email: '电子邮箱',
    emailPlaceholder: 'zhang@example.com',
    company: '公司名称',
    companyPlaceholder: 'XX科技有限公司',
    message: '留言',
    messagePlaceholder: '告诉我们您的项目需求...',
    submit: '发送消息',
    sending: '发送中...',
    success: '消息已成功发送！我们会尽快回复您。',
  },
};

export function ContactForm({ locale = 'en' }: ContactFormProps) {
  const t = content[locale];
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      console.log('Form submission:', data);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setShowSuccess(true);
      reset();

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400"
          >
            <CheckCircle size={20} />
            <p className="text-sm font-medium">{t.success}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
          >
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            placeholder={t.namePlaceholder}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-deep/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-brand-amber dark:focus:ring-brand-amber/20"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
          >
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder={t.emailPlaceholder}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-deep/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-brand-amber dark:focus:ring-brand-amber/20"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
          >
            {t.company}
          </label>
          <input
            id="company"
            type="text"
            {...register('company')}
            placeholder={t.companyPlaceholder}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-deep/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-brand-amber dark:focus:ring-brand-amber/20"
          />
          {errors.company && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.company.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-gray-900 dark:text-white"
          >
            {t.message}
          </label>
          <textarea
            id="message"
            rows={6}
            {...register('message')}
            placeholder={t.messagePlaceholder}
            className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-brand-deep focus:outline-none focus:ring-2 focus:ring-brand-deep/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-brand-amber dark:focus:ring-brand-amber/20"
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-base font-semibold text-white transition-all hover:bg-brand-blue hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 dark:bg-brand-amber dark:text-brand-deep dark:hover:bg-brand-amber/90 sm:w-auto"
        >
          {isSubmitting ? t.sending : t.submit}
          <Send
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </form>
    </div>
  );
}
