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
} from '@/app/[locale]/(user)/promotion/contents';
import PromotionCard from './promotionCard';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale, useTranslations } from 'next-intl';

export default function PromotionList() {
  const t = useTranslations('Promotion');
  const locale = useLocale();

  const container = useRef<HTMLDivElement>(null);
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  useGSAP(
    () => {
      const boxes = gsap.utils.toArray<HTMLElement>('.box');
      boxes.forEach((box) => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: box,
            start: 'top 75%',
            end: 'center 70%',
            scrub: true,
            // markers: true,
          },
        });

        timeline.from(box, {
          y: 50,
          opacity: 0.1,
          // scrub: true,
        });
      });
    },
    { scope: container }
  );
  return (
    <div
      className='flex flex-col w-full max-w-[1280px] h-full sm:p-4 px-0 pt-24 justify-center'
      ref={container}
    >
      <div className='box'>
        <PromotionCard
          promotion={<DolbyPromotion t={t} locale={locale} />}
          detail={<DolbyPromotionDetail t={t} locale={locale}/>}
          promotionBg={'bg-white '}
          detailBg={'bg-purple border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<ReferralPromotion t={t} locale={locale} />}
          promotionBg={'bg-white'}
          detail={<ReferralPromotionDetail t={t} locale={locale}/>}
          detailBg={'bg-purple border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='grid xl:grid-cols-3 2md:grid-cols-2 grid-cols-1 gap-4'>
        <div className='box'>
          <PromotionCard
            promotion={<KrPlatformPromotion t={t} locale={locale} />}
            detail={<KrPlatformPromotionDetail t={t} locale={locale}/>}
            promotionBg={'_bg-white bg-[#4325b2]'}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<MagazinePromotion t={t} locale={locale} />}
            detail={<MagazinePromotionDetail t={t} locale={locale}/>}
            promotionBg={'bg-white '}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<PlatformPromotion t={t} locale={locale} />}
            detail={<PlatformPromotionDetail t={t} locale={locale}/>}
            promotionBg={'bg-[#0E0E0E] border-1 border-[#ffffff6d]'}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<SnsPromotion t={t} locale={locale} />}
            detail={<SnsPromotionDetail t={t} locale={locale}/>}
            promotionBg={'bg-[#0E0E0E] border-1 border-[#ffffff6d]'}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<SmartlinkPromotion t={t} locale={locale} />}
            detail={<SmartlinkPromotionDetail t={t} locale={locale}/>}
            promotionBg={'bg-white'}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
        <div className='box'>
          <PromotionCard
            promotion={<PressPromotion t={t} locale={locale} />}
            detail={<PressPromotionDetail t={t} locale={locale}/>}
            promotionBg={'_bg-white bg-mint'}
            detailBg={'bg-purple border-1 border-[#ffffff6d]'}
          />
        </div>
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<PlaylistPromotion t={t} locale={locale} />}
          detail={<PlaylistPromotionDetail t={t} locale={locale}/>}
          promotionBg={'bg-white'}
          detailBg={'bg-purple border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<AudiosphrPromotion t={t} locale={locale} />}
          detail={<AudiosphrPromotionDetail t={t} locale={locale}/>}
          promotionBg={'bg-[#000000]'}
          detailBg={'bg-purple border-1 border-[#ffffff6d]'}
        />
      </div>
      <div className='box'>
        <PromotionCard
          promotion={<LivecoverPromotion t={t} locale={locale} />}
          detail={<LivecoverPromotionDetail t={t} locale={locale}/>}
          promotionBg={'bg-white'}
          detailBg={'bg-purple border-1 border-[#ffffff6d]'}
        />
      </div>
    </div>
  );
}
