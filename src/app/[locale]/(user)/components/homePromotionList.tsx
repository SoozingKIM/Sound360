import Link from 'next/link';
import HomePromotionCard from './homePromotionCard';
import { useTranslations } from 'next-intl';

export default function HomePromotionList() {
  const t = useTranslations('Home');
  return (
    <>
      <div
        className='grid 2sm:grid-cols-3 grid-cols-1 w-full 2sm:h-[600px] h-[1000px] grid-auto-rows-min sm:px-10 px-4 gap-5'
        style={{ gridAutoRows: 'minmax(0, 1fr)' }}
      >
        <HomePromotionCard
          name={t('Content2_promotion1')}
          className={'bg-zinc-500'}
        />
        <HomePromotionCard
          name={t('Content2_promotion2')}
          className={'bg-zinc-600'}
        />
        <HomePromotionCard
          name={t('Content2_promotion3')}
          className={'bg-zinc-700'}
        />
        <HomePromotionCard
          name={t('Content2_promotion4')}
          className={'bg-zinc-300'}
        />
        <HomePromotionCard
          name={t('Content2_promotion5')}
          className={'bg-zinc-400'}
        />
        <div className='flex flex-col w-full h-full text-white text-content justify-center '>
          <div className='mb-8'>
            <p>{t('Content2_more')}</p>
          </div>
          <Link href={'/delivery/promotion'}>
            <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:animate-none hover:bg-mint hover:text-black transition-all duration-500 animate-buttonBlinkMint'>
              <p>{t('Content2_btn')}</p>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
