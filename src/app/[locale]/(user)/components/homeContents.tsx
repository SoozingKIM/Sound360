import GoToDistribute from './goToDistribute';
import EmailCopyBtn from './emailCopyBtn';
import HomePromotionList from './homePromotionList';
import DspCarousel from './dspCarousel';
import HomeContentsSpatial from './homeContentsSpatial';
import { useTranslations } from 'next-intl';

export default function HomeContents() {
  const t = useTranslations('Home');
  return (
    <>
      <div className='flex flex-col w-screen h-full'>
        <section>
          <div className='flex w-screen justify-center items-center 2md:px-[60px] 2sm:px-8 px-4'>
            <div className='flex flex-col w-full max-w-[1200px] text-center mt-[10%]'>
              <section
                id='home-contents-spatial'
                className='h-screen flex justify-center items-center my-32 '
              >
                <HomeContentsSpatial />
              </section>
              <section id='home-contents-promotion' className='w-full h-auto'>
                <div className='py-20 rounded-3xl _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
                  <h1 className={`text-title mb-10`}>{t('Content2_title')}</h1>
                  <p className={`text-content pb-12 font-thin`}>
                    {t.rich('Content2_desc')}
                  </p>
                  <HomePromotionList />
                </div>
              </section>
              <div
                id='home-contents-investment'
                className='h-screen flex justify-center items-center flex-col mb-20 '
              >
                <h1 className={`text-title mb-10`}>{t('Content3_title')}</h1>
                <p className={`text-content font-thin`}>
                  {t.rich('Content3_desc', {
                    br: (chunks) => (
                      <span className='whitespace-nowrap'>{chunks}</span>
                    ),
                  })}
                </p>
                <div className='flex justify-center items-center mt-10'>
                  <EmailCopyBtn />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className='flex w-screen justify-center items-center'>
            <div className='flex flex-col w-full max-w-[1440px] h-screen items-center pt-10'>
              <h1 className={`text-title text-center mb-20 sm:px-[60px] px-4`}>
                {t.rich('Content4_title', {
                  br: (chunks) => (
                    <span className='whitespace-nowrap'>{chunks}</span>
                  ),
                })}
              </h1>
              <DspCarousel />
            </div>
          </div>
        </section>
        <section className='z-[300]'>
          <GoToDistribute />
        </section>
      </div>
    </>
  );
}
