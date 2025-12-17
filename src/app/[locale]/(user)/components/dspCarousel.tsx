import CarouselImg from './carouselImg';

export default function DspCarousel() {
  const gap = 'md:gap-36 _md:gap-28 sm:gap-24 gap-20';
  return (
    <>
      <div
        className={`relative flex ${gap} w-full md:h-[140px] _md:h-[70px] sm:h-[60px] h-[50px] overflow-x-hidden whitespace-nowrap bg-[#dadada42] sm:py-4 py-3 group`}
      >
        <div
          className={`flex h-full ${gap} animate-loopScroll group-hover:paused min-w-max`}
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
        <div
          className={`flex h-full ${gap} animate-loopScroll group-hover:paused min-w-max`}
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
