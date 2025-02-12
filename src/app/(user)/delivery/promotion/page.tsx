import Image from 'next/image';
import GoToDistribute from '../../components/goToDistribute';
import PromotionList from '../../components/promotionList';

export default function Promotion() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <div className='relative flex flex-col w-screen h-screen justify-end items-center'>
          <div className='absolute top-0 left-0 w-full h-full bg-black/20 z-20'></div>
          <div className='absolute bottom-0 translate-y-[50px] left-0 w-full h-[600px] bg-gradient-to-b from-transparent via-black/70 to-black z-20'></div>
          <Image
            src={'/image/man.jpg'}
            alt='bg-img'
            fill
            className='blur-md z-10 _mt-5'
          />
          <div className='text-center text-[48px] z-20 mb-24'>
            <p>
              SOUND360은
              <br />
              권리자와 아티스트를 위한 맞춤형 마케팅과 앨범 프로모션을 통해
              <br />
              아티스트와 팬들이 음악으로 더욱 깊이 연결될 수 있도록
              <br />
              수익 창출을 지원하는 혁신적인 플랫폼을 제공합니다.
            </p>
          </div>
        </div>
        <div className='flex flex-col w-screen  items-center justify-center px-[60px] z-30'>
          <PromotionList />
          <div className='flex justify-center h-screen w-full _bg-slate-300 px-6'>
            <GoToDistribute />
          </div>
        </div>
      </div>

      {/* <Content /> */}
    </>
  );
}
