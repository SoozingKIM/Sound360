'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import HomeContents from './(user)/components/homeContents';
import HomeSummary from './(user)/components/homeSummary';
// import GoToDistribute from './(user)/components/goToDistribute';

export default function ScrollAnimation() {
  gsap.registerPlugin(ScrollTrigger);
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
          end: '140% 60%',
          endTrigger: '.js-ScrollAnime',
          scrub: 1,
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
            scrub: 2,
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
            end: '+=700%',
            scrub: 1,
            pin: true,
            pinSpacing: true,
            toggleActions: 'play none reverse none',
            // markers: true,
          },
        })
        .to('.js-ScrollAnime-text', {
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
        })
        .to('.js-ScrollAnime-text', {
          opacity: 0,
          filter: 'blur(0px) brightness(1)',
        })
        .to('.js-ScrollAnime-text-2', {
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
        })
        .to('.js-ScrollAnime-text-2', {
          opacity: 0,
          filter: 'blur(0px) brightness(1)',
        })
        .to(
          '.js-ScrollAnime-movie',
          {
            clipPath: 'circle(0%)',
            ease: 'power2.inOut',
            scrub: 2,
          },
          'disappered'
        )
        .fromTo(
          '.summary',
          {
            opacity: 0,
            // visibility: 'hidden',
            // pointerEvents: 'auto',
            // zIndex: 20,
            // duration: 1,
            immediateRender: false,
          },
          {
            opacity: 1,
            ease: 'power2.inOut',
            // visibility: 'visible',
            zIndex: 20,
            // scrub: 1,
            // duration: 1,
            immediateRender: false,
            onStart: () => {
              gsap.set('.js-ScrollAnime-movie', { visibility: 'hidden' });
            },
            onReverseComplete: () => {
              gsap.set('.js-ScrollAnime-movie', { visibility: 'visible' });
            },
          }
        );
    },
    { scope: containerRef } // ✅ `scope`를 활용하여 GSAP 컨텍스트 최적화
  );

  const t = useTranslations('Home');
  const bodyFontClass_1 =
  t('lang') === 'jp' ? 'md:text-[2rem] sm:text-[1.5rem] text-[0.7rem]' : 'md:text-[2rem] sm:text-[1.5rem] text-[1rem]';
  const bodyFontClass_2 =
  t('lang') === 'jp' ? 'md:text-[2.3rem] sm:text-[1.8rem] text-[0.9rem]' : 'md:text-[2.3rem] sm:text-[1.8rem] text-[1.2rem]';

  return (
    <div ref={containerRef} className='w-screen h-auto relative bg-black '>
      <div className='absolute left-1/2 transform -translate-x-1/2 _top-4 _z-[60] _w-[800px] sm:h-[80px] h-[70px] sm:w-1/4 w-1/3 z-[200] '>
        <Link href={`/`}>
          <Image
            src='/logo/360_logo_wordmark_white.webp'
            fill
            alt='sound360 사운드360 logo'
            sizes=''
            className='logo sm:scale-[70%] scale-[100%] object-contain sm:w-auto w-screen h-auto'
            priority // 즉시 로드되도록 설정 (LCP 최적화)
            loading='eager' // lazy loading 방지
          />
        </Link>
      </div>
      <div className='relative w-screen sm:h-screen h-[70vh] bg-black video-start '>
        {/* <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[50%] _z-[200] scale-75'>
          <GoToDistribute />
        </div> */}
      </div>
      <div className='js-ScrollAnime _absolute w-screen h-screen flex justify-center items-center content z-[200] bg-black'>
        <div className='h-screen w-screen flex bg-black'>
          <div className='w-screen relative overflow-hidden mx-auto h-screen text-center'>
            <h2 className={`text-white w-screen ${bodyFontClass_1} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 js-ScrollAnime-text opacity-0 [filter:blur(7px)_brightness(2.3)] pointer-events-none`}>
              {t('Intro1')}
            </h2>
            <h2 className={`text-white w-screen ${bodyFontClass_1} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 js-ScrollAnime-text-2 opacity-0 [filter:blur(7px)_brightness(2.3)] pointer-events-none`}>
              {t('Intro2')}
              <br />
              <span className={`text-white ${bodyFontClass_2} font-bold`}>
                {t('Intro3')}
              </span>
            </h2>
            <div className='flex justify-center items-center summary opacity-0 absolute inset-0 w-screen h-auto _z-20 pointer-events-auto'>
              <HomeSummary />
            </div>
            <div className='w-full h-screen brightness-[40%]'>
              <video
                className='js-ScrollAnime-movie w-full h-screen object-cover [clip-path:circle(0%)] fixed'
                playsInline
                autoPlay
                loop
                muted
                preload='auto'
              >
                <source
                  src='https://pub-4f182b21891447c5b370c5d54a4c438d.r2.dev/intro.webm'
                  type='video/webm'
                />
                <source
                  src='https://pub-4f182b21891447c5b370c5d54a4c438d.r2.dev/intro.mp4'
                  type='video/mp4'
                />
              </video>
            </div>
          </div>
        </div>
      </div>
      <HomeContents />
    </div>
  );
}
