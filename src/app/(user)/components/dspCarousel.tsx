import Image from 'next/image';

export default function DspCarousel() {
  return (
    <>
      <div>
        <Image src='/dsp-logos/apple-music.svg' alt='apple-music' fill />
        <Image src='/dsp-logos/bugs.png' alt='bugs' />
        <Image src='/dsp-logos/flo.png' alt='flo' />
        <Image src='/dsp-logos/genie.png' alt='genie' />
        <Image src='/dsp-logos/melon.png' />
        <Image src='/dsp-logos/spotify.svg' />
        <Image src='/dsp-logos/tidal.svg' />
        <Image src='/dsp-logos/vibe.svg' />
        <Image src='/dsp-logos/youtube-music.png' />
      </div>
    </>
  );
}
