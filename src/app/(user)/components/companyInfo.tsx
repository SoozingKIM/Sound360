"use client";
import { useRef } from "react";

import { FaTelegramPlane } from 'react-icons/fa';
import { MdLocationPin } from 'react-icons/md';
import { BsFillTelephoneFill } from 'react-icons/bs';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CompanyInfo() {
  const container = useRef();
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  useGSAP(() => {
    const boxes = gsap.utils.toArray('.box');

    boxes.forEach((box, index) => {
      gsap.from(box, {
        y: 50 + (index * 80), // 각 박스마다 다른 시작 높이 설정 (100, 150, 200)
        opacity: 0,
        // duration: 1,
        // scrub: true,
        scrollTrigger: {
          trigger: box,
          start: 'top 90%',
          end: 'top 30%',
          toggleActions: 'play none none reverse',
        },
        delay: index * 0.4 // 시간 간격 유지
      });
    }),
      { scope: container };
  });
  return (
    <>
      <div className='grid sm:grid-cols-3  grid-cols-1 w-[1280px] gap-[0px] 2lg:gap-[30px] 2md:gap-[15px] _bg-slate-500 last:border-r-0 2md:text-[14px] text-[12px] text-white'>
        <div className='h-[140px] _w-1/3 bg-[#ffffff14] 2md:rounded-lg rounded-none _border-white 2md:border-none sm:border-b-0 sm:border-r-1 border-b-1 flex flex-col justify-center items-center gap-3 shadow-card-inset backdrop-blur-lg box'>
          <div>
            <FaTelegramPlane />
          </div>
          <div>audioguy.sound360@gmail.com</div>
          {/* <div></div> */}
        </div>
        <div className='h-[140px] _w-1/3 bg-[#ffffff14] 2md:rounded-lg rounded-none _border-white 2md:border-none sm:border-b-0 sm:border-r-1 border-b-1 flex flex-col justify-center items-center gap-3 text-center shadow-card-inset backdrop-blur-lg box'>
          <div>
            <MdLocationPin />
          </div>
          <div>
            서울시 종로구 율곡로 6 트윈트리타워
            <br />
            A동 16F - L
          </div>
        </div>
        <div className='h-[140px] _w-1/3 bg-[#ffffff14] 2md:rounded-lg rounded-none _border-white 2md:border-none sm:border-b-0 sm:border-r-1 flex flex-col justify-center items-center gap-3 shadow-card-inset backdrop-blur-lg box'>
          <BsFillTelephoneFill />
          <div>
            <p>+82 02 734 3348</p>
          </div>
        </div>
      </div>
    </>
  );
}
