import Link from 'next/link';
import HomePromotionCard from './homePromotionCard';

export default function HomePromotionList() {
  return (
    <>
      <div
        className='grid grid-cols-3 w-full _max-w-[1200px] h-[600px] _bg-slate-400 grid-auto-rows-min px-10 gap-5'
        style={{ gridAutoRows: 'minmax(0, 1fr)' }}
      >
        <HomePromotionCard
          name='돌비 애트모스 무료 제작'
          className={'bg-zinc-500'}
        />
        <HomePromotionCard name='추천인 제도' className={'bg-zinc-600'} />
        <HomePromotionCard name='음원 플랫폼 홍보' className={'bg-zinc-700'} />
        <HomePromotionCard name='소셜 미디어 홍보' className={'bg-zinc-300'} />
        <HomePromotionCard name='유튜브 Playlist' className={'bg-zinc-400'} />
        <div className='flex flex-col w-full h-full _bg-slate-300 text-white justify-center '>
          <div className='_bg-white mb-8 '>
            <p>
              더 많은 프로모션과
              <br />
              자세한 내용을 알고싶다면?
            </p>
          </div>
          <Link href={'/delivery/promotion'}>
            <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:animate-none hover:bg-[#00E9F5] hover:text-black transition-all duration-500 animate-buttonBlinkMint'>
              <p>모든 프로모션 보러가기 ▶︎</p>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
