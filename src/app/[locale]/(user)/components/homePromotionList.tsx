import Link from 'next/link';
import HomePromotionCard from './homePromotionCard';
import { useTranslations } from 'next-intl';

export default function HomePromotionList() {
  const t = useTranslations('Home');
  return (
    <>
      <div
        className='grid 2sm:grid-cols-3 grid-cols-1 w-full 2sm:h-[600px] h-[1300px] grid-auto-rows-min 2md:px-10 md:px-0 px-4 gap-5'
        style={{ gridAutoRows: 'minmax(0, 1fr)' }}
      >
        <HomePromotionCard
          name={t('Content2_promotion1')}
          className={'bg-zinc-500'}
          src='/image/dolby-atmos.webp'
          imgStyle='center 60%'
        />
        <HomePromotionCard
          name={t('Content2_promotion2')}
          className={'bg-zinc-700'}
          src='/image/referral-promo.webp'
          imgStyle='40% 20%'
        />
        <HomePromotionCard
          name={t('Content2_promotion3')}
          className={'bg-zinc-500'}
          src='/image/music-dsp.webp'
        />
        <HomePromotionCard
          name={t('Content2_promotion4')}
          className={'bg-black'}
          src='/image/sns-promo.webp'
          imgStyle='50% 50%'
        />
        <HomePromotionCard
          name={t('Content2_promotion5')}
          className={'bg-zinc-800'}
          src='/image/youtube-promo.webp'
        />
        <div className='flex flex-col w-full h-full text-white text-content justify-center '>
          <div className='mb-8'>
            <p>{t('Content2_more')}</p>
          </div>
          <Link href={'/promotion'}>
            <button className='px-8 py-3 border-1 rounded-full hover:animate-none hover:bg-mint hover:text-black transition-all duration-500 animate-buttonBlinkMint cursor-pointer'>
              <p className='cursor-pointer'>{t('Content2_btn')}</p>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
