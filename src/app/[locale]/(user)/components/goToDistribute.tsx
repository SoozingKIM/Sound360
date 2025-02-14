import GoToDistributeBtn from './goToDistributeBtn';
import { useTranslations } from 'next-intl';
export default function GoToDistribute() {
  const t = useTranslations('GoToDistribute');
  return (
    <>
      <div className='h-screen w-full flex justify-center items-center px-6 bg-black'>
        <div className='flex flex-col justify-center items-center pt-10 px-16 sm:scale-100 scale-85 '>
          <div className='text-center'>
            <h1 className='text-[60px] mb-10 font-bold'>{t('title')}</h1>
            <p className='mb-14 text-[20px] text-gray-400 '>{t('desc')}</p>
          </div>
          <GoToDistributeBtn goTo={t('btn')} />
        </div>
      </div>
    </>
  );
}
