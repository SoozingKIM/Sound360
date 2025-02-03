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

  useGSAP(() => {
    const boxes = gsap.utils.toArray('.box');
    boxes.forEach((box) => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: box, // 각 개별 요소를 트리거로 설정
          start: 'top 75%',
          end: 'center 70%',
          scrub: true,
          markers: true,
        },
      });

      timeline.from(box, {
        y: 50, // 아래에서 위로 이동
        opacity: 0.1, // 투명도 0 → 1 (점점 나타남)
        // duration: 1, // 지속시간 (scrub이 true이므로 무시될 수 있음)
        scrub: true,
        // ease: 'power3.out', // 부드러운 애니메이션 적용
      });
    }),
      { scope: container };
  });
  return (
    <div
      className='flex flex-col w-full max-w-[1280px] h-full p-4 sm:px-2 pt-24 justify-center _bg-red-700 _opacity-35'
      ref={container}
    >
      <div className='box'>
        <PromotionCard
          promotion={<DolbyPromotion />}
          detail={<DolbyPromotionDetail />}
          promotionBg={'bg-white '}
          detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<ReferralPromotion />}
          promotionBg={'bg-white'}
          detail={<ReferralPromotionDetail />}
          detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='grid xl:grid-cols-3 2md:grid-cols-2 grid-cols-1 gap-4'>
        <div className='box'>
          <PromotionCard
            promotion={<KrPlatformPromotion />}
            detail={<KrPlatformPromotionDetail />}
            promotionBg={'_bg-white bg-[#4325b2]'}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<MagazinePromotion />}
            detail={<MagazinePromotionDetail />}
            promotionBg={'bg-white '}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<PlatformPromotion />}
            detail={<PlatformPromotionDetail />}
            promotionBg={'bg-[#0E0E0E] border-1 border-[#ffffff6d]'}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
        {/* </div> */}
        {/* <div className='grid xl:grid-cols-3 grid-cols-2 gap-4'> */}
        <div className='box'>
          <PromotionCard
            promotion={<SnsPromotion />}
            detail={<SnsPromotionDetail />}
            promotionBg={'bg-[#0E0E0E] border-1 border-[#ffffff6d]'}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<SmartlinkPromotion />}
            detail={<SmartlinkPromotionDetail />}
            promotionBg={'bg-white'}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<PressPromotion />}
            detail={<PressPromotionDetail />}
            promotionBg={'_bg-white bg-[#00E8EA]'}
            detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
          />
        </div>
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<PlaylistPromotion />}
          detail={<PlaylistPromotionDetail />}
          promotionBg={'bg-white'}
          detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<AudiosphrPromotion />}
          detail={<AudiosphrPromotionDetail />}
          promotionBg={'bg-[#000000]'}
          detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<LivecoverPromotion />}
          detail={<LivecoverPromotionDetail />}
          promotionBg={'bg-white'}
          detailBg={'bg-[#4325b2] border-1 border-[#ffffff6d]'}
        />
      </div>
    </div>
  );
}
