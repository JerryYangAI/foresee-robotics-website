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
            className="mb-6 flex items-center gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-green-400"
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
            className="mb-2 block text-sm font-medium text-white"
          >
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            placeholder={t.namePlaceholder}
            className="w-full rounded-lg border border-white/[0.08] bg-[#1a1a1a] px-4 py-3 text-white transition-all duration-300 focus:border-space-cold-blue focus:outline-none focus:ring-2 focus:ring-space-cold-blue/10 placeholder:text-space-secondary"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-white"
          >
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder={t.emailPlaceholder}
            className="w-full rounded-lg border border-white/[0.08] bg-[#1a1a1a] px-4 py-3 text-white transition-all duration-300 focus:border-space-cold-blue focus:outline-none focus:ring-2 focus:ring-space-cold-blue/10 placeholder:text-space-secondary"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-medium text-white"
          >
            {t.company}
          </label>
          <input
            id="company"
            type="text"
            {...register('company')}
            placeholder={t.companyPlaceholder}
            className="w-full rounded-lg border border-white/[0.08] bg-[#1a1a1a] px-4 py-3 text-white transition-all duration-300 focus:border-space-cold-blue focus:outline-none focus:ring-2 focus:ring-space-cold-blue/10 placeholder:text-space-secondary"
          />
          {errors.company && (
            <p className="mt-1 text-sm text-red-400">
              {errors.company.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-white"
          >
            {t.message}
          </label>
          <textarea
            id="message"
            rows={6}
            {...register('message')}
            placeholder={t.messagePlaceholder}
            className="w-full resize-none rounded-lg border border-white/[0.08] bg-[#1a1a1a] px-4 py-3 text-white transition-all duration-300 focus:border-space-cold-blue focus:outline-none focus:ring-2 focus:ring-space-cold-blue/10 placeholder:text-space-secondary"
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-400">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-space-cold-blue px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#0066DD] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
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
