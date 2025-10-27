module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://foresee-robotics.com',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || 'https://foresee-robotics.com'}/sitemap.xml`,
    ],
  },
  exclude: ['/api/*', '/_next/*', '/static/*'],
  changefreq: 'weekly',
  priority: 0.7,
  transform: async (config, path) => {
    const customPriority = {
      '/': 1.0,
      '/about': 0.9,
      '/solutions': 0.9,
      '/products': 0.9,
      '/contact': 0.8,
      '/careers': 0.7,
      '/blog': 0.7,
    };

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: customPriority[path] || config.priority,
      lastmod: new Date().toISOString(),
    };
  },
};
