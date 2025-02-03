'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

// gsap.registerPlugin(ScrollTrigger);

export default function NavBar() {
  // const container = useRef();
  // gsap.registerPlugin(ScrollTrigger, useGSAP);
  // useGSAP(
  //   () => {
  //     gsap.from('.logo', {
  //       y: '75vh',
  //       scale: 4,
  //       yPercent: -10,
  //       scrollTrigger: {
  //         trigger: '.content',
  //         start: 'top bottom',
  //         end: 'top center',
  //         endTrigger: '.content',
  //         scrub: 3,
  //         markers: true,
  //       },
  //     });

  //     // gsap.to('.content', {
  //     //   ScrollTrigger: {
  //     //     trigger: '.content',
  //     //     start: 'center 50%',
  //     //     pin: true,
  //     //     snap: {
  //     //       snapTo: 'center', // 스냅 위치 (중앙)
  //     //       duration: 0.5, // 스냅 이동 속도
  //     //       delay: 0, // 지연 시간 없음
  //     //       ease: 'power1.inOut',
  //     //     },
  //     //     markers: true,
  //     //   },
  //     // });

  //     // const tl = gsap
  //     //   .timeline({
  //     //     scrollTrigger: {
  //     //       trigger: 'wrapper',
  //     //       pin: true,
  //     //       scrub: 2,
  //     //       start: 'top top',
  //     //       end: '+=5000',
  //     //     },
  //     //   })
  //     //   .to('.video', {
  //     //     clipPath: 'circle(100%)',
  //     //   });
  //     // .fromTo(
  //     //   'h1',
  //     //   { left: '100vw' },
  //     //   {
  //     //     left: -gsap.getProperty('h1', 'width'),
  //     //   },
  //     //   '<'
  //     // );
  //   },
  //   { scope: container }
  // );
  // const menu = ['Promotion', 'Albums', 'Contact'];
  return (
    <>
      {/* <div className='sticky top-0 z-50'> */}
      {/* <div className='fixed top-4'> */}
      <div
      // className='w-screen h-screen overflow-y-scroll '
      >
        <div className='w-screen fixed h-[100px] px-10 bg-black flex justify-between items-center z-50'>
          <div>
            <Link
              className=' text-white mx-1 px-4 _py-6 text-[12px]'
              href={`/delivery/promotion`}
            >
              PROMOTION
            </Link>
            <Link
              className=' text-white mx-1 px-4 _py-6 text-[12px]'
              href={`/delivery/albums`}
            >
              ALBUMS
            </Link>
          </div>
          <div>
            <Link
              className=' text-white mx-1 px-4 _py-6 text-[12px]'
              href={`/delivery/contact`}
            >
              CONTACT
            </Link>
            <Link
              className=' text-white mx-1 px-4 _py-6 text-[12px]'
              href={`/delivery/`}
            >
              EMPTY
            </Link>
          </div>
        </div>
        <div className='fixed left-1/2 transform -translate-x-1/2 _top-4 z-[60] _w-[800px] h-[100px] w-1/4 _max-w-[350px] _bg-slate-400 '>
          {/* <div className='_logo'> */}
          {/* SOUND360 */}
          <Link href={'/delivery/test'}>
            <Image
              src='/logo/360_logo_wordmark_white-01.png'
              fill
              objectFit='contain'
              // height={100}
              // width={100}
              alt='홈링크로고'
              className='logo scale-[70%]'
            />
          </Link>
          {/* </div> */}
        </div>
      </div>
    </>
  );
}

// export default function NavBar() {
//   const menu = ['Promotion', 'Albums', 'Contact'];
//   return (
//     <>
//       <div className='sticky top-0 z-50'>
//         <div className=' absolute left-1/2 transform -translate-x-1/2 top-4'>
//           <div className='pl-2 pr-9 _bg-zinc-600/50 bg-white/20 rounded-full text-md flex items-center backdrop-blur-xl'>
//             <Link href={'/delivery'} className='flex mr-10 rounded-full'>
//               <Image
//                 src='/logo/360_social_profile-02.png'
//                 height={55}
//                 width={55}
//                 alt='홈링크로고'
//               />
//             </Link>
//             {menu.map((m, i) => (
//               <Link
//                 key={i}
//                 className=' text-white mx-1 px-2 py-6'
//                 href={`/delivery/${m.toLowerCase()}`}
//               >
//                 {m}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
