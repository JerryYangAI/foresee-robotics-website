import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { ClientLayout } from '@/components/ClientLayout';
import './globals.css';
import '../styles/theme.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://foreseerobotics.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s | Foresee Robotics',
    default: 'Foresee Robotics - AI Powered Industrial Robots & Visual Inspection Systems',
  },
  description: 'Foresee Robotics provides cutting-edge embodied AI solutions for automotive manufacturing, including Fly-Scan seat inspection robots, grinding robots, and ironing robots. Automate your quality control today.',
  keywords: ['Embodied AI', 'Industrial Robotics', 'Visual Inspection', 'Automotive Manufacturing', 'Seat Inspection', 'Grinding Robot', '机器人', '具身智能', '人工智能'],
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
    title: 'Foresee Robotics - AI Powered Industrial Robots & Visual Inspection Systems',
    description: 'Foresee Robotics provides cutting-edge embodied AI solutions for automotive manufacturing, including Fly-Scan seat inspection robots, grinding robots, and ironing robots. Automate your quality control today.',
    images: [
      {
        url: `${siteUrl}/api/og`,
        width: 1200,
        height: 630,
        alt: 'Foresee Robotics - Embodied AI Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@foresee_robotics',
    creator: '@foresee_robotics',
    title: 'Foresee Robotics - AI Powered Industrial Robots & Visual Inspection Systems',
    description: 'Foresee Robotics provides cutting-edge embodied AI solutions for automotive manufacturing, including Fly-Scan seat inspection robots, grinding robots, and ironing robots. Automate your quality control today.',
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
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <ClientLayout>{children}</ClientLayout>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
