// export default function DeliveryTest() {return<>
// <div className="w-screen h-screen overflow-y-scroll snap-y snap-mandatory">
//     <div className="w-screen h-screen bg-red-500 snap-start snap-always">1</div>
//     <div className="w-screen h-screen bg-blue-500 snap-start snap-always">2</div>
//     <div className="w-screen h-screen bg-green-500 snap-start snap-always">3</div>
// </div>
// </>}
'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HomeAnimation() {
  //   useEffect(() => {
  //     // 초기 상태 설정
  //     gsap.set(".hero-text", { opacity: 0, y: 50 });

  //     let tl = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: ".hero-container",
  //         start: "top 60%", // 화면의 60% 지점에서 시작
  //         end: "bottom top",
  //         scrub: true,
  //         markers: true, // 디버깅용 (배포 시 삭제 가능)
  //       },
  //     });

  //     tl.to(".hero-container", {
  //       scale: 0.8,
  //       y: -50,
  //       opacity: 0.5,
  //       duration: 1,
  //     }).to(
  //       ".hero-text",
  //       {
  //         opacity: 1,
  //         y: 0,
  //         duration: 1,
  //       },
  //       "-=0.5" // 첫 번째 애니메이션과 일부 겹치도록 설정
  //     );
  //   }, []);

  return (
    <>
      {/* <div className='w-screen h-screen bg-black'></div>
      <div className='relative w-screen h-screen bg-black'>
        <Image
          src='/image/bg-vinyl.jpg'
          height={400}
          width={400}
          alt='홈링크로고'
        />
      </div> */}
    </>
  );
}
