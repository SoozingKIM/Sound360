'use client';
import { useState } from 'react';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function PromotionCard({
  promotion,
  detail,
  promotionBg,
  detailBg,
}) {
  const [isDetail, setIsDetail] = useState(false);

  const handleClick = () => {
    setIsDetail(!isDetail);
  };
  // gsap.registerPlugin(ScrollTrigger, useGSAP);
  // const container = useRef();

  // useGSAP(
  //   () => {
  //     const timeline = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: container.current,
  //         start: 'top 100%',
  //         end: 'bottom 100%',
  //         scrub: true,
  //         markers: true,
  //       },
  //     });

  //     timeline.from(container.current, {
  //       y: 50, // 아래에서 위로 이동
  //       opacity: 0, // 투명도 0 → 1 (점점 나타남)
  //       duration: 1, // 지속시간 (scrub이 true이므로 무시될 수 있음)
  //       ease: 'power3.out', // 부드러운 애니메이션 적용
  //     });
  //   },
  //   { scope: container }
  // );
  return (
    <button
      className={`relative w-full h-[45rem] mb-10 rounded-3xl cursor-pointer transition-all duration-400  ${
        isDetail ? detailBg : promotionBg
      }`}
      onClick={handleClick}
      // ref={container}
    >
      {/* Promotion */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          isDetail ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {promotion}
      </div>

      {/* Detail */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          isDetail ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {detail}
      </div>
    </button>
  );
}
