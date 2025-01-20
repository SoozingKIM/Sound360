import Content from '@/app/(user)/components/content';
import HomeScreen from '../components/homeScreen';
import HomeContents from '../components/homeContents';

export default function Delivery() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex w-full h-full _justify-center _items-center'>
        <section>
          {/* <HomeScreen /> */}
          <div
            className='w-full h-screen bg-white'
            style={{
              WebkitMaskImage: "url('/logo/360_logo_wordmark_white-01.png')",
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'bottom',
              WebkitMaskSize: 'contain',
              maskImage: "url('/logo/360_logo_wordmark_white-01.png')",
              maskRepeat: 'no-repeat',
              maskPosition: 'bottom',
              maskSize: 'contain',
            }}
          ></div>
          <HomeContents />
        </section>
        {/* <h1 className='bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500'>
          유통사 소개 페이지
        </h1> */}
      </div>
      {/* <Content /> */}
    </>
  );
}
