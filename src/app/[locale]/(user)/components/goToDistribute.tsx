import GoToDistributeBtn from './goToDistributeBtn';
import { useTranslations } from 'next-intl';

export default function GoToDistribute() {
  const t = useTranslations('GoToDistribute');
  const bodyFontClass_title =
  t('lang') === 'jp' ? 'text-[32px]' : 'text-[40px]';
  const bodyFontClass_desc =
  t('lang') === 'jp' ? 'text-[14px]' : 'text-[16px]';

  return (
    <>
      <div className='h-screen w-screen flex justify-center items-center px-6 sm:pt-0 pt-[70px] bg-black _bg-zinc-500'>
        <div className=' flex flex-col justify-center items-center sm:pt-10 pt-3 sm:px-16 px-4  _bg-slate-200'>
          <div className='text-center'>
            <h1 className={`sm:text-[60px] ${bodyFontClass_title} mb-10 font-bold sm:leading-inherit leading-tight`}>
              {t('title')}
            </h1>
            <p className={`sm:mb-14 mb-3 sm:text-[20px] ${bodyFontClass_desc} text-gray-400 `}>
              {t('desc')}
            </p>
          </div>
          <div className='sm:scale-100 scale-[70%] _bg-slate-500'>
            <GoToDistributeBtn goTo={t('btn')} />
          </div>
        </div>
      </div>
    </>
  );
}
