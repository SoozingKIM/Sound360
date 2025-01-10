import GoToDistribute from '../../components/goToDistribute';
import PromotionList from '../../components/promotionList';

export default function Promotion() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex flex-col w-full h-full justify-center items-center'>
        <div>
          <h1>프로모션 페이지</h1>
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
