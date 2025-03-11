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

export const metadata: Metadata = {
  title: 'SOUND360 Music Distribution',
  description: 'SOUND360 Music Distribution',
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
      <Head>
        <meta
          name='naver-site-verification'
          content='b36caf30b49cf42b3f15bf7fe4ef86f95b5fae26'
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
