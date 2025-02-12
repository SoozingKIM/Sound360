'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import HomeContents from './(user)/components/homeContents';
import HomeSummary from './(user)/components/homeSummary';
import NavBar from './(user)/components/navbar';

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
          // markers: true,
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
            scrub: 3,
            // markers: true,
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
            end: '+=700%',
            scrub: 2,
            pin: true,
            pinSpacing: true,
            // markers: true,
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
        });
    },
    { scope: containerRef } // ✅ `scope`를 활용하여 GSAP 컨텍스트 최적화
  );

  return (
    <div
      ref={containerRef}
      className='w-screen h-auto _overflow-x-hidden relative '
    >
      <NavBar />
      <div className='fixed left-1/2 transform -translate-x-1/2 _top-4 z-[60] _w-[800px] h-[80px] w-1/4 _max-w-[350px] _bg-slate-400 '>
        <Link href={`/`}>
          <Image
            src='/logo/360_logo_wordmark_white.webp'
            fill
            alt='홈링크로고'
            className='logo scale-[70%] object-contain'
          />
        </Link>
      </div>
      <div className='relative w-screen h-screen bg-black video-start '></div>
      <div className='js-ScrollAnime _absolute w-full h-screen flex justify-center items-center _bg-[#DABCB0] content z-[100]'>
        <div className='h-screen flex '>
          <div className='w-full relative overflow-hidden mx-auto h-screen '>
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
            <div className='summary opacity-0 absolute inset-0 _z-10 w-full h-full'>
              <HomeSummary />
            </div>
            <div className='w-full h-screen  z-[100]'>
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
        </div>
      </div>
      <HomeContents />
    </div>
  );
}
