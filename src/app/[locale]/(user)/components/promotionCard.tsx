'use client';
import { useState } from 'react';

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
      className={`relative w-full 2md:h-[45rem] md:h-[42rem] sm:h-[34rem] h-[30rem] mb-20 _rounded-xl cursor-pointer transition-all duration-400  ${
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
          isDetail ? 'opacity-100 px-10' : 'opacity-0'
        }`}
      >
        {detail}
      </div>
    </button>
  );
}
