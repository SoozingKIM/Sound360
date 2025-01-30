'use client';

import { useEffect, useRef } from 'react';
// import { ReactLenis } from 'lenis/react';
import Lenis from 'lenis';

import { HeroUIProvider } from "@heroui/react";

export function Providers({ children }: { children: React.ReactNode }) {
  // const container = useRef(null);
  // useEffect(() => {
  //   // const lenis = new Lenis();
  //   // lenis.on('scroll', ScrollTrigger.update);

  //   // gsap.ticker.add((time) => {
  //   //   lenis.raf(time * 1000);
  //   // });

  //   // gsap.ticker.lagSmoothing(0);
  //   const lenis = new Lenis();
  //   function raf(time: number) {
  //     lenis.raf(time);
  //     requestAnimationFrame(raf);
  //   }

  //   requestAnimationFrame(raf);
  // }, []);
  return <HeroUIProvider>{children}</HeroUIProvider>;
}
