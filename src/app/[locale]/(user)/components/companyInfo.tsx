'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';

import { FaTelegramPlane } from 'react-icons/fa';
import { MdLocationPin } from 'react-icons/md';
import { BsFillTelephoneFill } from 'react-icons/bs';

const card =
  'h-[140px] bg-[#ffffff14] 2md:rounded-lg md:rounded-none rounded-lg 2md:border-none sm:border-b-0 border-[#ffffff06] flex flex-col justify-center items-center gap-5 shadow-card-inset backdrop-blur-lg';

export default function CompanyInfo() {
  const t = useTranslations('Contact');
  const container = useRef<HTMLDivElement>(null);
  const bodyFontClass =
  t('lang') === 'jp' ? 'font-noto_sans_jp' : 'font-dm_mono';

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(
    () => {
      const boxes = gsap.utils.toArray<HTMLElement>('.box');
      boxes.forEach((box, index) => {
        gsap.from(box, {
          y: 50 + index * 80,
          opacity: 0,
          scrollTrigger: {
            trigger: box,
            start: 'top 90%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.4,
        });
      });
    },
    { scope: container }
  );
  return (
    <>
      <div
        ref={container}
        className={`grid md:grid-cols-3  grid-cols-1 md:w-[1280px] w-[80%] 2lg:gap-[30px] 2md:gap-[15px] md:gap-[0px] gap-[40px] 2md:text-[14px] md:text-[12px] text-[14px] text-white ${bodyFontClass} box`}
      >
        <div className={`${card} sm:border-r-1 border-b-1`}>
          <FaTelegramPlane />
          <div>support@audioguyrecords.com</div>
        </div>
        <div className={`${card} sm:border-r-1 border-b-1 text-center box`}>
          <MdLocationPin />
          <div>{t('address')}</div>
        </div>
        <div className={`${card} sm:border-none box`}>
          <BsFillTelephoneFill />
          <div>
            <p>+82 02 734 3348</p>
          </div>
        </div>
      </div>
    </>
  );
}
