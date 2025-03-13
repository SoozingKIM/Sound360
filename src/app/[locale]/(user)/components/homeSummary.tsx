import { useTranslations } from 'next-intl';
import Link from 'next/link';

function Card({ gradients, text, rounded = 'rounded-3xl', href }) {
  return (
    <>
      <Link href={href}>
        <div className='relative group'>
          <div
            className={`absolute -inset-0.5 ${gradients} ${rounded} blur-sm transition-all duration-500 ease-in-out`}
          ></div>
          <div
            className={`relative flex justify-center items-center lg:w-[270px] lg:h-[180px] w-[210px] h-[140px] ${rounded} bg-[#0a0a0a] transition-all duration-500 ease-in-out overflow-hidden`}
          >
            <div
              className={`absolute inset-0 ${gradients} transition-opacity duration-500`}
            ></div>
            <div
              className={`relative z-10 flex flex-col justify-center items-center lg:w-[267px] lg:h-[177px] w-[207px] h-[137px] bg-[#101010] ${rounded} text-[#f2f2f2] text-center lg:text-[20px] text-[17px] transition-all duration-500 ease-in-out`}
            >
              {text}
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}

export default function HomeSummary() {
  const t = useTranslations('Home');

  return (
    <>
      <div className='flex w-screen h-auto _h-screen _bg-[#7d4e4e] justify-center items-center _wz-[180]'>
        <div className='w-full max-w-[1200px] grid md:grid-cols-3 grid-cols-1 md:gap-0 gap-10 justify-items-center xl:m-20 lg:m-10 m-6'>
          <Card
            href='#home-contents-spatial'
            gradients='bg-gradient-to-r from-pink via-blue to-mint text-[9px]'
            text={<span>{t('Summary1')}</span>}
          />
          <Card
            href='#home-contents-promotion'
            gradients='bg-gradient-to-r from-blue via-mint  to-green'
            text={<span>{t('Summary2')}</span>}
          />
          <Card
            href='#home-contents-investment'
            gradients='bg-gradient-to-r from-green via-yellow to-pink'
            text={<span>{t('Summary3')}</span>}
          />
        </div>
      </div>
    </>
  );
}
