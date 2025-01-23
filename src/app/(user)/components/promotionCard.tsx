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

  return (
    <button
      className={`relative w-full h-[45rem] mb-8 rounded-3xl cursor-pointer transition-all duration-400  ${
        isDetail ? detailBg : promotionBg
      }`}
      onClick={handleClick}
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
