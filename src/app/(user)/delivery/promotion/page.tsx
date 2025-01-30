import GoToDistribute from '../../components/goToDistribute';
import PromotionList from '../../components/promotionList';

export default function Promotion() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <div className='flex flex-col w-screen h-screen justify-center items-center'>
          <div className='text-center text-[48px]'> <p>
        SOUND360은
        <br />
        아티스트와 팬들이 음악으로 더욱 깊이 연결될 수 있도록
        <br />
        최상의 음질과 유통 환경을 제공합니다.
        <br />
        권리자와 아티스트를 위한 맞춤형 마케팅과 앨범 프로모션을 통해
        <br />
        수익 창출을 지원하는 혁신적인 플랫폼을 제공합니다.
      </p></div>
        </div>
        <div className='flex flex-col w-screen items-center justify-center px-[60px]'>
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
