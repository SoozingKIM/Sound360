import Image from 'next/image';
import Link from 'next/link';

export default function GoToHome() {
  return (
    <>
      <div className='fixed left-1/2 transform -translate-x-1/2 md:h-[80px] h-[70px] w-1/4 z-[200]'>
        <Link
          href={'/'}
          className='absolute top-0 left-1/2 transform -translate-x-1/2 flex justify-center items-center md:w-[180px] w-[150px] md:h-[80px] h-[70px]'
        >
          <Image
            src='/logo/360_logo_wordmark_white.webp'
            width={180}
            height={120}
            priority
            className='object-contain'
            alt='sound360 사운드360 유통사 로고'
          />
        </Link>
      </div>
    </>
  );
}
