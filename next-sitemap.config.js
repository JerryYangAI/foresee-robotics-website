module.exports = {
  siteUrl: process.env.SITE_URL || 'https://foresee-ai.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};
