export interface SEOConfig {
  locale?: 'en' | 'zh';
  titleTemplate?: string;
  defaultTitle?: string;
  description?: string;
  canonical?: string;
  openGraph?: any;
  twitter?: any;
  additionalMetaTags?: any[];
  additionalLinkTags?: any[];
}

export const getDefaultSEO = (locale: 'en' | 'zh' = 'en'): SEOConfig => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://foresee-robotics.com';
  const ogImageUrl = `${siteUrl}/og-image.png`;

  const descriptions = {
    en: 'Foresee Robotics: From perception to awareness. Embodied intelligence that liberates people from dangerous, dull, and repetitive work.',
    zh: '知来具身智能：让AI从感知走向觉知，以具身智能解放危险、枯燥、重复的劳动。',
  };

  const titles = {
    en: 'Foresee Robotics',
    zh: '知来具身智能 | Foresee Robotics',
  };

  return {
    titleTemplate: '%s | Foresee Robotics',
    defaultTitle: titles[locale],
    description: descriptions[locale],
    canonical: siteUrl,
    openGraph: {
      type: 'website',
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      url: siteUrl,
      siteName: 'Foresee Robotics',
      title: titles[locale],
      description: descriptions[locale],
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: 'Foresee Robotics - Embodied Intelligence',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      handle: '@foresee_robotics',
      site: '@foresee_robotics',
      cardType: 'summary_large_image',
    },
    additionalMetaTags: [
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'theme-color',
        content: '#002B5B',
      },
      {
        name: 'keywords',
        content: locale === 'en' 
          ? 'robotics, embodied AI, artificial intelligence, automation, intelligent systems'
          : '机器人, 具身智能, 人工智能, 自动化, 智能系统',
      },
    ],
    additionalLinkTags: [
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
      {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
        sizes: '180x180',
      },
      {
        rel: 'manifest',
        href: '/site.webmanifest',
      },
    ],
  };
};

export const pageSEO = {
  home: {
    en: {
      title: 'Home',
      description: 'Foresee Robotics: From perception to awareness. Embodied intelligence that liberates people from dangerous, dull, and repetitive work.',
    },
    zh: {
      title: '首页',
      description: '知来具身智能：让AI从感知走向觉知，以具身智能解放危险、枯燥、重复的劳动。',
    },
  },
  about: {
    en: {
      title: 'About Us',
      description: 'Leading the revolution in embodied artificial intelligence. Creating intelligent systems that bridge the gap between AI and the physical world.',
    },
    zh: {
      title: '关于我们',
      description: '定义汽车制造业的具身智能标准。将深厚的行业 Know-how 与具身人工智能深度融合。',
    },
  },
  solutions: {
    en: {
      title: 'Solutions',
      description: 'Discover our embodied AI solutions designed to transform industries and liberate people from dangerous, repetitive tasks.',
    },
    zh: {
      title: '解决方案',
      description: '探索我们的具身智能解决方案，旨在改变行业并解放人们免受危险、重复性任务的困扰。',
    },
  },
  products: {
    en: {
      title: 'Products',
      description: 'Explore our range of intelligent robotics products powered by embodied AI technology.',
    },
    zh: {
      title: '产品',
      description: '探索我们由具身智能技术驱动的智能机器人产品系列。',
    },
  },
  careers: {
    en: {
      title: 'Careers',
      description: 'Join our team and help shape the future of embodied artificial intelligence.',
    },
    zh: {
      title: '加入我们',
      description: '加入我们的团队，共同塑造具身人工智能的未来。',
    },
  },
  contact: {
    en: {
      title: 'Contact Us',
      description: 'Get in touch with Foresee Robotics to learn more about our embodied AI solutions.',
    },
    zh: {
      title: '联系我们',
      description: '联系知来具身智能，了解更多关于我们的具身智能解决方案。',
    },
  },
  blog: {
    en: {
      title: 'Blog',
      description: 'Insights and updates on embodied AI, robotics, and the future of intelligent systems.',
    },
    zh: {
      title: '博客',
      description: '关于具身智能、机器人技术和智能系统未来的见解和更新。',
    },
  },
};
