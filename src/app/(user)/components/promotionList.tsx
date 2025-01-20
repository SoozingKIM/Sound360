import {
  DolbyPromotion,
  DolbyPromotionDetail,
  KrPlatformPromotion,
  KrPlatformPromotionDetail,
  LivecoverPromotion,
  LivecoverPromotionDetail,
  MagazinePromotion,
  MagazinePromotionDetail,
  PlatformPromotion,
  PlatformPromotionDetail,
  PlaylistPromotion,
  PlaylistPromotionDetail,
  PressPromotion,
  PressPromotionDetail,
  ReferralPromotion,
  ReferralPromotionDetail,
  SmartlinkPromotion,
  SmartlinkPromotionDetail,
  SnsPromotion,
  SnsPromotionDetail,
} from '../delivery/promotion/contents';
import PromotionCard from './promotionCard';

export default function PromotionList() {
  return (
    <div className='flex flex-col w-full max-w-[1280px] h-full p-4 justify-center _bg-red-700 _opacity-35'>
      <PromotionCard
        promotion={<DolbyPromotion />}
        detail={<DolbyPromotionDetail />}
        promotionBg={'bg-white '}
        detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
      />
      <PromotionCard
        promotion={<ReferralPromotion />}
        promotionBg={'bg-white'}
        detail={<ReferralPromotionDetail />}
        detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
      />
      <div className='grid grid-cols-3 gap-4'>
        <PromotionCard
          promotion={<KrPlatformPromotion />}
          detail={<KrPlatformPromotionDetail />}
          promotionBg={'bg-white'}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
        <PromotionCard
          promotion={<MagazinePromotion />}
          detail={<MagazinePromotionDetail />}
          promotionBg={'bg-white '}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
        <PromotionCard
          promotion={<PlatformPromotion />}
          detail={<PlatformPromotionDetail />}
          promotionBg={'bg-[#0E0E0E] border-2 border-[#ffffff6d]'}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
      </div>
      <div className='grid grid-cols-3 gap-4'>
        <PromotionCard
          promotion={<SnsPromotion />}
          detail={<SnsPromotionDetail />}
          promotionBg={'bg-[#0E0E0E] border-2 border-[#ffffff6d]'}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
        <PromotionCard
          promotion={<SmartlinkPromotion />}
          detail={<SmartlinkPromotionDetail />}
          promotionBg={'bg-white'}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
        <PromotionCard
          promotion={<PressPromotion />}
          detail={<PressPromotionDetail />}
          promotionBg={'bg-white'}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
      </div>

      <PromotionCard
        promotion={<PlaylistPromotion />}
        detail={<PlaylistPromotionDetail />}
        promotionBg={'bg-white'}
        detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
      />
      <PromotionCard
        promotion={<LivecoverPromotion />}
        detail={<LivecoverPromotionDetail />}
        promotionBg={'bg-white'}
        detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
      />
    </div>
  );
}
