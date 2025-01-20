// 'use client';
// import Image from 'next/image';

// 'use client';

// import React, { useState, useEffect } from 'react';
// import './style.css';

// export default function HomeScreen() {
//   const [scrollProgress, setScrollProgress] = useState(1);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollWatcher = document.querySelector('.scroll-watcher');
//       const rect = scrollWatcher.getBoundingClientRect();
//       const progress = Math.min(2, Math.max(1, rect.width / window.innerWidth));
//       console.log(window.innerWidth);
//       console.log(rect.width);
//       console.log(progress);
//       if (progress > 1) {
//         setScrollProgress(progress);
//       } else {
//         setScrollProgress(1);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const topStyle = {
//     transform: `translateY(${(scrollProgress - 1) * -100}%)`,
//     transition: 'transform 0.1s ease',
//   };

//   const bottomStyle = {
//     transform: `translateY(${(scrollProgress - 1) * 100}%)`,
//     transition: 'transform 0.1s ease',
//   };

//   return (
//     <div className='w-screen h-full'>
//       <div
//         className={`w-screen scroll-watcher ${scrollProgress > 1 ? 'bg-disappear' : ''}`}
//       ></div>
//       {/* <div className={`_fixed w-screen h-full bg-[#00ffff] _overflow-visible`}> */}
//       <div className='fixed h-[2500px] w-screen bg-slate-300 '></div>
//       <div className='fixed h-96 w-screen bg-slate-500 '></div>
//       {/* </div> */}

//       {/* sticky */}
//       {/* <div className='sticky top-0 left-0 w-screen h-screen overflow-hidden z-40'>
//         <div
//           className='h-[58vh] w-screen  _bg-blue-400 bg-black z-40'
//           style={topStyle}
//         ></div>
//         <div
//           className='absolute bottom-0 w-screen h-[42vh]  _bg-blue-300 bg-black z-40'
//           style={bottomStyle}
//         >
//           <div
//             className='w-full h-full bg-white'
//             style={{
//               WebkitMaskImage: "url('/logo/360_logo_wordmark_white-01.png')",
//               WebkitMaskRepeat: 'no-repeat',
//               WebkitMaskPosition: 'center',
//               WebkitMaskSize: 'contain',
//               maskImage: "url('/logo/360_logo_wordmark_white-01.png')",
//               maskRepeat: 'no-repeat',
//               maskPosition: 'center',
//               maskSize: 'contain',
//             }}
//           ></div>
//         </div>
//       </div> */}
//       <div className='h-96 w-full bg-slate-500'></div>
//     </div>
//   );
// }

// export default function HomeScreen() {
//   return (
//     <>
//       <div className='scroll-watcher'></div>
//       <div className='fixed w-screen h-full bg-orange-300'></div>
//       <div className='_fixed  sticky top-0 left-0 w-screen h-screen bg-red-600'>
//         <div className='h-full bg-blue-400 z-40'></div>
//         {/* 검정색 배경 */}
//         {/* <div className='_fixed top-0 left-0 w-screen h-screen bg-black'> */}
//         {/* PNG 마스크 처리 */}
//         <div className='absolute bottom-0 w-full h-[42vh] bg-blue-300 z-40'>
//           <div
//             className=' w-full h-full bg-white'
//             style={{
//               WebkitMaskImage: "url('/logo/360_logo_wordmark_white-01.png')",
//               WebkitMaskRepeat: 'no-repeat',
//               WebkitMaskPosition: 'center',
//               WebkitMaskSize: 'contain',
//               maskImage: "url('/logo/360_logo_wordmark_white-01.png')",
//               maskRepeat: 'no-repeat',
//               maskPosition: 'center',
//               maskSize: 'cover',
//             }}
//           ></div>
//         </div>
//         {/* </div> */}
//       </div>
//       <div className='h-96 w-full bg-slate-500'></div>
//       {/* <div className='w-screen h-screen flex flex-col bg-gradient-to-r from-green-500 to-blue-500'>
//         <div className='w-screen h-auto custom-mask'>
//           <Image
//             src='/logo/360_logo_wordmark_white-01.png'
//             alt='home screen logo'
//             fill
//             style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
//           />
//         </div>
//       </div> */}
//     </>
//   );
// }
