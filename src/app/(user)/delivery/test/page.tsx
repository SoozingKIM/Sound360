'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import HomeContents from '../../components/homeContents';
import HomeSummary from '../../components/homeSummary';

export default function ScrollAnimation() {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  const containerRef = useRef(null);

  useGSAP(
    () => {
      // ✅ 첫 번째 애니메이션: `.js-ScrollAnime-movie`의 clip-path 변화
      gsap.from('.logo', {
        y: '75vh',
        scale: 4,
        yPercent: -10,
        scrollTrigger: {
          trigger: '.js-ScrollAnime',
          start: 'top bottom',
          end: 'top center',
          endTrigger: '.js-ScrollAnime',
          scrub: 2,
          markers: true,
        },
      });

      gsap
        .timeline({
          scrollTrigger: {
            // id: 'scale',
            // trigger: '.section01',
            trigger: '.video-start',
            start: '40% top',
            endTrigger: '.js-ScrollAnime',
            end: 'center top',
            scrub: true,
            markers: true,
          },
        })
        .to('.js-ScrollAnime-movie', {
          clipPath: 'circle(100%)',
          ease: 'none',
        });

      // ✅ 두 번째 애니메이션: `.js-ScrollAnime-text` 나타나기 + 핀 고정
      gsap
        .timeline({
          scrollTrigger: {
            id: 'pin',
            trigger: '.js-ScrollAnime',
            start: 'top top',
            // endTrigger: '.pin-end',
            end: '+=1000%',
            scrub: 2,
            pin: true,
            pinSpacing: true,
            markers: true,
          },
        })
        .to('.js-ScrollAnime-text', {
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
        })
        .to(
          '.js-ScrollAnime-text',
          {
            opacity: 0,
            filter: 'blur(0px) brightness(1)',
          },
          'next'
        )
        .to(
          '.js-ScrollAnime-text-2',
          {
            opacity: 1,
            filter: 'blur(0px) brightness(1)',
          },
          'next'
        )
        .to(
          '.js-ScrollAnime-text-2',
          {
            opacity: 0,
            filter: 'blur(0px) brightness(1)',
          },
          'disappered'
        )
        .to(
          '.js-ScrollAnime-movie',
          {
            clipPath: 'circle(0%)',
            ease: 'none',
          },
          'disappered'
        )
        .to('.summary', {
          scrub: 3,
          opacity: 1,
        })
        .to('.scroll-end', { opacity: 1, duration: 1 });
      //   gsap.to('.summary', {
      //     scrollTrigger: {
      //       trigger: '.summary',
      //       start: 'top center', // 화면 중앙에 닿을 때 시작
      //       end: '+=200%', // 추가로 200% 스크롤 길이 동안 고정
      //       scrub: 3,
      //       pin: true, // `.summary`를 고정시켜 오래 보이게 함
      //       markers: true,
      //     },
      //     opacity: 1,
      //   });
    },
    { scope: containerRef } // ✅ `scope`를 활용하여 GSAP 컨텍스트 최적화
  );

  return (
    <div
      ref={containerRef}
      className='w-screen h-auto _overflow-x-hidden relative'
    >
      <div className='w-screen fixed h-[100px] px-10 bg-black flex justify-between items-center z-50'>
        <div>
          <Link
            className=' text-white mx-1 px-4 _py-6 text-[12px] font-'
            href={`/delivery/promotion`}
          >
            PROMOTION
          </Link>
          <Link
            className=' text-white mx-1 px-4 _py-6 text-[12px]'
            href={`/delivery/promotion`}
          >
            ALBUMS
          </Link>
        </div>
        <div>
          <Link
            className=' text-white mx-1 px-4 _py-6 text-[12px]'
            href={`/delivery/promotion`}
          >
            CONTACT
          </Link>
          <Link
            className=' text-white mx-1 px-4 _py-6 text-[12px]'
            href={`/delivery/promotion`}
          >
            EMPTY
          </Link>
        </div>
      </div>
      <div className='fixed left-1/2 transform -translate-x-1/2 _top-4 z-[60] _w-[800px] h-[100px] w-1/4 _max-w-[350px] _bg-slate-400 '>
        {/* <div className='_logo'> */}
        {/* SOUND360 */}
        <Image
          src='/logo/360_logo_wordmark_white-01.png'
          fill
          objectFit='contain'
          // height={100}
          // width={100}
          alt='홈링크로고'
          className='logo scale-[70%]'
        />
        {/* </div> */}
      </div>
      <div className='relative w-screen h-screen bg-black video-start'></div>

      {/* Section 02 (애니메이션 적용) */}
      <div className='js-ScrollAnime _absolute w-full h-screen flex justify-center items-center _bg-[#DABCB0] content'>
        <div className='h-screen flex _flex-col _justify-between'>
          {/* 페이지 이미지 */}
          <div className='w-full relative overflow-hidden mx-auto h-screen'>
            {/* 페이지 이미지 타이틀 */}
            <h2 className='text-white text-[2rem] text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 js-ScrollAnime-text opacity-0 [filter:blur(7px)_brightness(2.3)]'>
              <p>
                SOUND360은
                <br />
                오디오가이의 세계 최초 공간음향 전문 유통 브랜드로,
                <br />
                돌비 애트모스 기반의 공간음향 기술을 통해
                <br />
                아티스트의 음악적 비전을 실현합니다.
              </p>
            </h2>
            <h2 className='text-white text-[4.5rem] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 js-ScrollAnime-text-2 opacity-0 [filter:blur(7px)_brightness(2.3)]'>
              Second
            </h2>
            {/* Summary Section */}
            <div className='summary opacity-0 absolute inset-0 z-10 w-full h-full '>
              <HomeSummary />
              {/* 스크롤 길이를 늘리는 빈 div 추가 */}
            </div>
            {/* <div className='w-full h-[150vh] scroll-end z-0 bg-transparent'></div> */}
            {/* 동영상 배경 */}
            <div className='w-full h-screen'>
              <video
                className='js-ScrollAnime-movie w-full h-screen object-cover [clip-path:circle(0%)] '
                autoPlay
                loop
                muted
              >
                <source src='/video/video.mp4' type='video/mp4' />
              </video>
            </div>
          </div>

          {/* 페이지 텍스트 */}
          {/* <div className='w-[88%] text-[1.3rem] flex justify-between mx-auto mb-[2.5rem]'>
            <p className='js-ScrollAnime-text opacity-0 [filter:blur(7px)_brightness(2.3)]'>
              Scroll-Triggered Animated Text
            </p>
          </div> */}
        </div>
      </div>
      {/* <div className='w-screen h-screen bg-orange-400 new'></div> */}
      <HomeContents />
    </div>
  );
}
