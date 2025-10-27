import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { ClientLayout } from '@/components/ClientLayout';
import './globals.css';
import '../styles/theme.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://foresee-robotics.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s | Foresee Robotics',
    default: '知来具身智能 | Foresee Robotics',
  },
  description: '知来具身智能：让AI从感知走向觉知，以具身智能解放危险、枯燥、重复的劳动。',
  keywords: ['robotics', 'embodied AI', 'artificial intelligence', 'automation', 'intelligent systems', '机器人', '具身智能', '人工智能'],
  authors: [{ name: 'Foresee Robotics' }],
  creator: 'Foresee Robotics',
  publisher: 'Foresee Robotics',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'zh_CN',
    url: siteUrl,
    siteName: 'Foresee Robotics',
    title: '知来具身智能 | Foresee Robotics',
    description: '知来具身智能：让AI从感知走向觉知，以具身智能解放危险、枯燥、重复的劳动。',
    images: [
      {
        url: `${siteUrl}/api/og`,
        width: 1200,
        height: 630,
        alt: 'Foresee Embodied Intelligence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@foresee_robotics',
    creator: '@foresee_robotics',
    title: '知来具身智能 | Foresee Robotics',
    description: '知来具身智能：让AI从感知走向觉知，以具身智能解放危险、枯燥、重复的劳动。',
    images: [`${siteUrl}/api/og`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-dark.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          <ClientLayout>{children}</ClientLayout>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
