import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { ClientLayout } from '@/components/ClientLayout';
import './globals.css';
import '../styles/theme.css';

export const metadata: Metadata = {
  title: 'Foresee Embodied Intelligence',
  description: 'Foresee the Future, Act with Intelligence',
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
