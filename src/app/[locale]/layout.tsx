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
import Head from 'next/head';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'SOUND360 | 사운드360 music distribution',
  description: '공간음향 음원 전문 유통사 SOUND360',
  icons: {
    icon: '/fav.ico',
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

  const jsonLd = {
    '@context': 'https://sound360music.com',
    '@type': 'WebSite',
    url: 'https://sound360music.com',
    name: 'SOUND360',
  };

  return (
    <html
      lang={locale}
      className={`w-auto h-auto ${getFontClasses()} whitespace-pre-line`}
    >
      <Script
        id='json-ld'
        type='application/ld+json'
        strategy='afterInteractive'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://sound360music.com',
            '@type': 'WebSite',
            name: 'SOUND360',
            url: 'https://sound360music.com',
          }),
        }}
      />
      <Head>
        <link
          rel='preload'
          as='image'
          href='/logo/360_logo_wordmark_white.webp'
          type='image/webp'
        />
      </Head>
      <body className='m-0 p-0 bg-black'>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <SmoothScroll>
              <NavBar />
              {children}
            </SmoothScroll>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
