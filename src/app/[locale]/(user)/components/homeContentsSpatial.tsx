import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function HomeContentsSpatial() {
  const t = useTranslations('Home');
  return (
    <>
      <div className='w-full '>
        <div className='flex flex-col justify-center items-center py-20 rounded-3xl  _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
          <h1 className='text-title mb-10'>{t('Content1_title')}</h1>
          <p className='text-content font-thin'>
            {t.rich('Content1_desc', {
              br: (chunks) => (
                <span className='whitespace-nowrap'>{chunks}</span>
              ),
            })}
          </p>
          <div className='w-full max-w-[768px] h-full max-h-[800px] mt-10 rounded-xl justify-between _bg-emerald-900'>
            <div className='flex flex-col w-full h-full bg-[#c5c5c51f] pt-20 rounded-md justify-center border-1 border-[#ffffff6d] '>
              <div className='flex w-full sm:px-20 px-5 py-20 pt-3 _bg-slate-600'>
                <div className='relative w-full h-auto aspect-[3.3/1] opacity-95 '>
                  <Image
                    src='/image/sound360-albums-shadow.webp'
                    alt='sound360 사운드360 제작 앨범'
                    fill
                    style={{
                      objectFit: 'contain',
                      objectPosition: 'center bottom',
                    }}
                  />
                </div>
              </div>
              <div className='w-full bg-[#f6f6f6] text-black text-content text-[13px] py-8 rounded-b-md px-1'>
                <p>{t('Content1_studio')} 🎉</p>
                <Link href={'https://www.sound360studio.com/'} target='_blank'>
                  <button className='px-8 py-3 border-1 text-content rounded-full cursor-pointer hover:animate-none hover:bg-purple transition-all duration-500 mt-5 text-white animate-buttonBlinkPurple'>
                    <p>{t('Content1_btn')}</p>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
