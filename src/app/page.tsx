'use client';

import { useEffect, useRef } from 'react';
// import { ReactLenis } from 'lenis/react';
import Lenis from 'lenis';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// import Image from 'next/image';
// import NavBar from '@/components/navbar';
import Link from 'next/link';
import Footer from '@/app/(user)/components/footer';

export default function Home() {
  const container = useRef(null);
  useEffect(() => {
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
    // const lenis = new Lenis();
    // function raf(time: number) {
    //   lenis.raf(time);
    //   requestAnimationFrame(raf);
    // }

    // requestAnimationFrame(raf);
  }, []);

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  useGSAP(
    () => {
      gsap.to('.a', {
        scrollTrigger: '.a', // start the animation when ".box" enters the viewport (once)
        x: 100,
      });
      gsap.to('.b', {
        scrollTrigger: '.b', // start the animation when ".box" enters the viewport (once)
        x: 100,
      });
      gsap.from('.c', {
        opacity: 0,
        y: 400,
        duration: 1,
      });
    },
    {
      scope: container,
    }
  );

  return (
    <>
      {/* <NavBar //>/ */}
      <video
        autoPlay
        width='100%'
        height='100%'
        preload='auto'
        muted
        loop
        className='absolute top-0 left-0 object-cover z-[-1]'
      >
        <source src='/video/video.mp4' type='video/mp4' />
      </video>
      <div className='flex flex-col w-full h-screen justify-center items-center bg-black bg-opacity-40'>
        {/* <Image
          src="/logo/Audiosphere_signature-white.png"
          width={174}
          height={30}
          alt="main-logo"
        ></Image> */}

        <h1 className='font-polysansBulky text-[5rem] normal  _italic text-white m-0'>
          SOUND360
        </h1>
        <div className='flex gap-52 m-20'>
          <Link
            className='flex justify-center items-center w-32 h-10 rounded-md no-underline text-yellow-300 bg-white/40 backdrop-blur-sm '
            href='https://www.sound360studio.com/'
            // as="/studio"
          >
            Sutdio
          </Link>
          <Link
            className='flex justify-center items-center w-32 h-10 rounded-md no-underline text-yellow-300 bg-white/40 backdrop-blur-sm '
            href='/delivery'
          >
            유통
          </Link>
        </div>
      </div>

      <div className='flex justify-center items-center h-48 w-full bg-yellow-100'>
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
      </div>
      <div className='flex justify-center items-center h-48 w-full bg-yellow-200'>
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
      </div>
      <div className='flex justify-center items-center h-48 w-full bg-yellow-300'>
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
        우리의 장점은 이것 저것 어쩌구 저쩌구 입니다. <br />
      </div>

      <div ref={container}>
        <div
          className='a w-96 h-96 bg-slate-500 flex justify-center items-center mb-24 '
          ref={container}
        >
          a
        </div>
        <div
          className='b w-96 h-96 bg-slate-200 flex justify-center items-center mb-24'
          ref={container}
        >
          b
        </div>
        <div className='c w-96 h-96 bg-slate-800 flex justify-center items-center mb-24'>
          c
        </div>
      </div>
      <Footer />
    </>
  );
}

//{' '}
{
  /* <p className="font-polysansBulky  text-9xl  italic">AUDIOSPHERE</p> */
}
//{' '}
{
  /* <p className="font-polysansMedian text-4xl normal text-white">PolySans</p>
    // <p className="font-polysansMedian  text-4xl  italic text-white">
    //   PolySans
    // </p>
    // <p className="font-polysansNeutral text-4xl normal text-white">
    //   PolySans
    // </p>
    // <p className="font-polysansNeutral  text-4xl  italic text-white">
    //   PolySans
    // </p>
    // <p className="font-polysansSlim text-4xl normal text-white">PolySans</p>
    // <p className="font-polysansSlim  text-4xl  italic text-white">PolySans</p> */
}
//{' '}
{
  /*
    // <div className="flex flex-col " ref={container}>
    //   <header className="header">
    //     <h1 className="title">ScrollTrigger</h1>
    //     <button className="button">Jump to C</button>
    //   </header>
    //   <div
    //     className="a w-96 h-96 bg-slate-500 flex justify-center items-center mb-24 "
    //     ref={container}
    //   >
    //     a
    //   </div>
    //   <div
    //     className="b w-96 h-96 bg-slate-200 flex justify-center items-center mb-24"
    //     ref={container}
    //   >
    //     b
    //   </div>
    //   <div className="c w-96 h-96 bg-slate-800 flex justify-center items-center mb-24">
    //     c
    //   </div>
    //   <div className="line"></div>
    // </div> */
}
