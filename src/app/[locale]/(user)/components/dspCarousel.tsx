import CarouselImg from './carouselImg';

export default function DspCarousel() {
  return (
    <>
      <div className='relative flex gap-24 w-full md:h-[70px] sm:h-[50px] h-[40px] overflow-x-hidden whitespace-nowrap bg-[#ffffff42] sm:py-4 py-3 group md:scale-100 _scale-80'>
        <div className='flex h-full gap-24 animate-loopScroll group-hover:paused min-w-max'>
          <CarouselImg path='/dsp-logos/tidal.svg' alt='tidal' />
          <CarouselImg path='/dsp-logos/spotify.svg' alt='spotify' />
          <CarouselImg path='/dsp-logos/apple-music.svg' alt='apple' />
          <CarouselImg path='/dsp-logos/youtube-music.webp' alt='youtube' />
          <CarouselImg path='/dsp-logos/melon.webp' alt='melon' />
          <CarouselImg path='/dsp-logos/flo.webp' alt='flo' />
          <CarouselImg path='/dsp-logos/vibe.svg' alt='vibe' />
          <CarouselImg path='/dsp-logos/genie.webp' alt='genie' />
        </div>
        <div
          className='flex h-full gap-24 animate-loopScroll group-hover:paused min-w-max'
          aria-hidden='true'
        >
          <CarouselImg path='/dsp-logos/tidal.svg' alt='tidal' />
          <CarouselImg path='/dsp-logos/spotify.svg' alt='spotify' />
          <CarouselImg path='/dsp-logos/apple-music.svg' alt='apple' />
          <CarouselImg path='/dsp-logos/youtube-music.webp' alt='youtube' />
          <CarouselImg path='/dsp-logos/melon.webp' alt='melon' />
          <CarouselImg path='/dsp-logos/flo.webp' alt='flo' />
          <CarouselImg path='/dsp-logos/vibe.svg' alt='vibe' />
          <CarouselImg path='/dsp-logos/genie.webp' alt='genie' />
        </div>
      </div>
    </>
  );
}
