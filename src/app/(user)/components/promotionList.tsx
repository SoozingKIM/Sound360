'use client';
import {
  AudiosphrPromotion,
  AudiosphrPromotionDetail,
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

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function PromotionList() {
  const container = useRef();
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.promo1',
          start: 'top 100%',
          end: 'bottom 100%',
          scrub: true,
          markers: true,
        },
      });

      timeline.from('.promo1', {
        y: 50, // 아래에서 위로 이동
        opacity: 0, // 투명도 0 → 1 (점점 나타남)
        duration: 1, // 지속시간 (scrub이 true이므로 무시될 수 있음)
        ease: 'power3.out', // 부드러운 애니메이션 적용
      });
    },
    { scope: container }
  );
  return (
    <div
      className='flex flex-col w-full max-w-[1280px] h-full p-4 justify-center _bg-red-700 _opacity-35'
      ref={container}
    >
      <div className=' _bg-slate-50 _box'>
        <PromotionCard
          promotion={<DolbyPromotion />}
          detail={<DolbyPromotionDetail />}
          promotionBg={'bg-white '}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
      </div>
      <div className=' _bg-slate-50 promo1'>
        <PromotionCard
          promotion={<ReferralPromotion />}
          promotionBg={'bg-white'}
          detail={<ReferralPromotionDetail />}
          detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
        />
      </div>
      <div className='grid grid-cols-3 gap-4'>
        <div className='_box _bg-slate-50 _mb-10 _promo1'>
          <PromotionCard
            promotion={<KrPlatformPromotion />}
            detail={<KrPlatformPromotionDetail />}
            promotionBg={'bg-white'}
            detailBg={'bg-[#4325b2] border-2 border-[#ffffff6d]'}
          />
        </div>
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
        promotion={<AudiosphrPromotion />}
        detail={<AudiosphrPromotionDetail />}
        promotionBg={'bg-[#000000]'}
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
