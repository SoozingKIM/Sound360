'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

export default function Home() {
  const container = useRef(null);
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  useGSAP(
    () => {
      gsap.to('.a', {
        scrollTrigger: '.a', // start the animation when ".box" enters the viewport (once)
        x: 500,
      });
      gsap.to('.b', {
        scrollTrigger: '.b', // start the animation when ".box" enters the viewport (once)
        x: 500,
      });
      gsap.to('.c', {
        scrollTrigger: '.c', // start the animation when ".box" enters the viewport (once)
        x: 500,
      });
    },
    {
      scope: container,
    }
  );

  return (
    <div id="smooth-wrapper">
      <h1>Hello</h1>
      <div className="flex flex-col " ref={container}>
        <header className="header">
          <h1 className="title">ScrollTrigger</h1>
          <button className="button">Jump to C</button>
        </header>
        <div
          className="a w-96 h-96 bg-slate-500 flex justify-center items-center mb-24 "
          ref={container}
        >
          a
        </div>
        <div
          className="b w-96 h-96 bg-slate-200 flex justify-center items-center mb-24"
          ref={container}
        >
          b
        </div>
        <div className="c w-96 h-96 bg-slate-800 flex justify-center items-center mb-24">
          c
        </div>
        <div className="line"></div>
      </div>
    </div>
  );
}
