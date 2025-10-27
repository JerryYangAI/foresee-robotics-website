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
  description: 'Foresee Robotics: From perception to awareness. Embodied intelligence that liberates people from dangerous, dull, and repetitive work.',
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
    description: 'Foresee Robotics: From perception to awareness. Embodied intelligence that liberates people from dangerous, dull, and repetitive work.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Foresee Robotics - Embodied Intelligence',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@foresee_robotics',
    creator: '@foresee_robotics',
    title: '知来具身智能 | Foresee Robotics',
    description: 'Foresee Robotics: From perception to awareness. Embodied intelligence that liberates people from dangerous, dull, and repetitive work.',
    images: ['/og-image.png'],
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
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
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
