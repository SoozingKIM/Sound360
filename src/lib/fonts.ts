import localFont from 'next/font/local';
import { DM_Mono, Noto_Sans_KR, IBM_Plex_Sans_KR } from 'next/font/google';

export const dm_mono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
  preload: true,
});

export const ibm_plex_sans = IBM_Plex_Sans_KR({
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
  preload: true,
});

export const noto_sans_kr = Noto_Sans_KR({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-noto-sans-kr',
  display: 'swap',
  preload: true,
});

export const line_seed = localFont({
  src: [
    {
      path: '../app/fonts/local/LineSeedKR-Rg.woff2',
      weight: '300',
      style: 'regular',
    },
    {
      path: '../app/fonts/local/LINESeedKR-Bd.woff2',
      weight: '600',
      style: 'bold',
    },
    {
      path: '../app/fonts/local/LINESeedKR-Th.woff2',
      weight: '100',
      style: 'thin',
    },
  ],
  variable: '--font-line-seed',
});

export const stunning_sans = localFont({
  src: [{ path: '../app/fonts/local/StunningSans.woff2' }],
  variable: '--font-stunning-sans',
});

export const founders_grotesk = localFont({
  src: [
    {
      path: '../app/fonts/local/FoundersGrotesk-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../app/fonts/local/FoundersGrotesk-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/local/FoundersGrotesk-Medium.otf',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-founders-grotesk',
});

export const polysans_bulky = localFont({
  src: [
    {
      path: '../app/fonts/local/PolySansTrial-Bulky.otf',
      style: 'normal',
    },
    {
      path: '../app/fonts/local/PolySansTrial-BulkyItalic.otf',
      style: 'italic',
    },
  ],
  variable: '--font-polysans-bulky',
});

export const polysans_median = localFont({
  src: [
    { path: '../app/fonts/local/PolySansTrial-Median.otf', style: 'normal' },
    {
      path: '../app/fonts/local/PolySansTrial-MedianItalic.otf',
      style: 'italic',
    },
  ],
  variable: '--font-polysans-median',
});

export const polysans_neutral = localFont({
  src: [
    {
      path: '../app/fonts/local/PolySansTrial-Neutral.otf',
      style: 'normal',
    },
    {
      path: '../app/fonts/local/PolySansTrial-NeutralItalic.otf',
      style: 'italic',
    },
  ],
  variable: '--font-polysans-neutral',
});

export const polysans_slim = localFont({
  src: [
    { path: '../app/fonts/local/PolySansTrial-Slim.otf', style: 'normal' },
    {
      path: '../app/fonts/local/PolySansTrial-SlimItalic.otf',
      style: 'italic',
    },
  ],
  variable: '--font-polysans-slim',
});

// 모든 폰트 클래스와 변수를 결합한 문자열을 반환하는 유틸리티 함수
export const getFontClasses = () => {
  return `${dm_mono.className} ${dm_mono.variable}
    ${ibm_plex_sans.className} ${ibm_plex_sans.variable}
    ${line_seed.className} ${line_seed.variable}
    ${noto_sans_kr.className} ${noto_sans_kr.variable}
    ${founders_grotesk.className} ${founders_grotesk.variable}
    ${polysans_bulky.className} ${polysans_bulky.variable} 
    ${polysans_neutral.className} ${polysans_neutral.variable} 
    ${polysans_median.variable} ${polysans_median.className} 
    ${polysans_slim.className} ${polysans_slim.variable}
    ${stunning_sans.className} ${stunning_sans.variable}`;
};
