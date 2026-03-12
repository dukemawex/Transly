import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/context/Providers';

export const metadata: Metadata = {
  title: {
    default: 'Transly – Translate at Scale',
    template: '%s | Transly',
  },
  description:
    'Professional translation and localization platform. Translate your content into 100+ languages with AI-powered accuracy and human review.',
  keywords: [
    'translation',
    'localization',
    'SaaS',
    'AI translation',
    'professional translation',
    'language services',
  ],
  authors: [{ name: 'Transly Team' }],
  creator: 'Transly',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://transly.io',
    siteName: 'Transly',
    title: 'Transly – Translate at Scale',
    description:
      'Professional translation and localization platform for businesses of all sizes.',
    images: [
      {
        url: 'https://transly.io/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Transly',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transly – Translate at Scale',
    description:
      'Professional translation and localization platform for businesses of all sizes.',
    images: ['https://transly.io/og-image.png'],
    creator: '@translyio',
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white dark:bg-slate-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
