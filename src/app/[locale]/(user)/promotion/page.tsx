import Image from 'next/image';
import GoToDistribute from '@/app/[locale]/(user)/components/goToDistribute';
import PromotionList from '@/app/[locale]/(user)/components/promotionList';
import { useTranslations } from 'next-intl';

// export const runtime = 'edge';
export default function Promotion() {
  const t = useTranslations('Promotion');

  return (
    <>
      <div className='text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <div className='relative flex flex-col w-screen h-screen justify-end items-center'>
          <div className='absolute top-0 left-0 w-full h-fullz-20'></div>
          <div className='absolute bottom-0 translate-y-[50px] left-0 w-full h-[600px] bg-gradient-to-b from-transparent via-black/70 to-black z-20'></div>
          <Image
            src={'/image/man.webp'}
            alt='bg-img'
            fill
            className='blur-md z-10'
          />
          <div className='text-center xl:text-[48px] lg:text-[40px] 2md:text-[36px] md:text-[32px] sm:text-[28px] text-[20px] z-20 mb-24 2md:px-10 2sm:px-5 px-2 font-noto_sans_kr'>
            <p>{t('title')}</p>
          </div>
        </div>
        <div className='flex flex-col w-screen  items-center justify-center sm:px-[60px] px-4 z-30'>
          <PromotionList />
          <div className='flex justify-center h-screen w-full px-6'>
            <GoToDistribute />
          </div>
        </div>
      </div>
    </>
  );
}
