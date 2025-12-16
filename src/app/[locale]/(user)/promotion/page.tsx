import Image from 'next/image';
import GoToDistribute from '@/app/[locale]/(user)/components/goToDistribute';
import PromotionList from '@/app/[locale]/(user)/components/promotionList';
import { useTranslations } from 'next-intl';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Promotion | SOUND360',
  description: 'SOUND360 Music Promotion',
};

export default function Promotion() {
  const t = useTranslations('Promotion');
  const bodyFontClass = t('lang') === 'jp' ? 'xl:text-[36px] lg:text-[32px] 2md:text-[30px] md:text-[26px] 2sm:text-[20px] sm:text-[18px] text-[14px]' : 'xl:text-[48px] lg:text-[40px] 2md:text-[36px] md:text-[32px] sm:text-[28px] text-[24px]';

  return (
    <>
      <div className='text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <section className='relative flex flex-col w-screen h-screen justify-end items-center'>
          <div className='absolute top-0 left-0 w-full h-fullz-20'></div>
          <div className='absolute bottom-0 translate-y-[50px] left-0 w-full h-[600px] bg-gradient-to-b from-transparent via-black/70 to-black z-20'></div>
          <Image
            src={'/image/man.webp'}
            alt='bg-img'
            fill
            className='blur-sm z-10'
          />
          <div className={`text-center ${bodyFontClass} z-20 mb-24 2md:px-10 2sm:px-7 px-5 font-noto_sans_kr`}>
            {t('lang') === 'jp' ? (
              <p className='whitespace-pre-wrap _break-keep font-noto_sans_jp'>
                {t('title')}
              </p>
            ) : (
              <p className='whitespace-pre-wrap break-keep font-noto_sans_kr'>
                {t('title')}
              </p>
            )}
          </div>
        </section>
        <section className='flex flex-col w-screen items-center justify-center 2md:px-[60px] sm:px-[32px] px-4 z-30'>
          <PromotionList />
        </section>
        <section className='z-[800]'>
          <GoToDistribute />
        </section>
      </div>
    </>
  );
}
