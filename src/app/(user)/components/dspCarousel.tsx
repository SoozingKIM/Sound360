'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function DspCarousel() {
  return (
    <>
      <div className='flex gap-24 w-full h-[80px] overflow-hidden group bg-[#ffffff42] py-4 group '>
        <div className='flex _relative _w-full h-full _bg-slate-300 gap-24 animate-loopScroll  group-hover:paused'>
          <Image
            src='/dsp-logos/tidal.svg'
            alt='tidal'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/spotify.svg'
            alt='spotify'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/apple-music.svg'
            alt='apple-music'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            // fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />

          <Image
            src='/dsp-logos/youtube-music.png'
            alt='youtube-music'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/melon.png'
            alt='melon'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/flo.png'
            alt='flo'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/vibe.svg'
            alt='vibe'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/genie.png'
            alt='genie'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
        </div>
        <div
          className='flex _relative _w-full h-full _bg-slate-300 gap-24 animate-loopScroll  group-hover:paused'
          aria-hidden='true'
        >
          <Image
            src='/dsp-logos/tidal.svg'
            alt='tidal'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/spotify.svg'
            alt='spotify'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/apple-music.svg'
            alt='apple-music'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            // fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/youtube-music.png'
            alt='youtube-music'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />

          <Image
            src='/dsp-logos/melon.png'
            alt='melon'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/flo.png'
            alt='flo'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/vibe.svg'
            alt='vibe'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
          <Image
            src='/dsp-logos/genie.png'
            alt='genie'
            width={300}
            height={100}
            className='max-w-none _bg-slate-500 w-auto'
            //   fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
          />
        </div>
      </div>
    </>
  );
}
