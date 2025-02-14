import localFont from 'next/font/local';
import { DM_Mono, Noto_Sans_KR } from 'next/font/google';

export const dm_mono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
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

export const polysans_bulky = localFont({
  src: [
    {
      path: '../app/fonts/local/PolySansTrial-Bulky.otf',
      style: 'normal',
    },
  ],
  variable: '--font-polysans-bulky',
});

export const polysans_neutral = localFont({
  src: [
    {
      path: '../app/fonts/local/PolySansTrial-Neutral.otf',
      style: 'normal',
    },
  ],
  variable: '--font-polysans-neutral',
});

// 모든 폰트 클래스와 변수를 결합한 문자열을 반환하는 유틸리티 함수
export const getFontClasses = () => {
  return `${dm_mono.className} ${dm_mono.variable}
    ${line_seed.className} ${line_seed.variable}
    ${noto_sans_kr.className} ${noto_sans_kr.variable}
    ${polysans_bulky.className} ${polysans_bulky.variable} 
    ${polysans_neutral.className} ${polysans_neutral.variable}`;
};
