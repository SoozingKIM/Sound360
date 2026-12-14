import { ReactNode } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { getFontClasses } from '@/lib/fonts';
import SmoothScroll from './smoothScroll';

import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import NavBar from './(user)/components/navbar';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'SOUND360 Music',
  description: '공간음향 음원을 전문으로 유통하는 음악 유통사 사운드360',
  icons: {
    icon: '/fav.ico',
  },
  alternates: {
    canonical: 'https://sound360music.com/ko',
  },
  openGraph: {
    title: 'SOUND360 Music',
    description:
      'SOUND360 - The Specialist of Spatial Audio Music Distribution',
    images: [
      {
        url: '/og.png',
      },
    ],
    siteName: 'SOUND360 Music',
    url: 'https://sound360music.com',
    type: 'website',
  },
  other: {
    'naver-site-verification': 'b36caf30b49cf42b3f15bf7fe4ef86f95b5fae26',
  },
};

interface RootLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  if (!routing.locales.includes(locale as 'en' | 'ko')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`w-auto h-auto ${getFontClasses()} whitespace-pre-line`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src='https://www.googletagmanager.com/gtag/js?id=G-E2LJ8ZNM2X'
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-E2LJ8ZNM2X');`,
          }}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SOUND360 Music',
              url: 'https://sound360music.com',
              hasPart: [
                {
                  '@type': 'SiteNavigationElement',
                  name: 'Promotion',
                  url: 'https://sound360music.com/promotion',
                },
                {
                  '@type': 'SiteNavigationElement',
                  name: 'Albums',
                  url: 'https://sound360music.com/albums',
                },
                {
                  '@type': 'SiteNavigationElement',
                  name: 'Contact',
                  url: 'https://sound360music.com/contact',
                },
              ],
            }),
          }}
        />
        <link
          rel='preload'
          as='image'
          href='/logo/360_logo_wordmark_white.webp'
          type='image/webp'
        />
      </head>
      <body className='m-0 p-0 bg-black'>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <SmoothScroll>
              <NavBar />
              {children}
            </SmoothScroll>
          </Providers>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
