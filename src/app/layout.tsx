import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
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
          <Navbar locale="en" />
          <main className="min-h-screen">{children}</main>
          <Footer locale="en" />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
