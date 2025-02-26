import Image from 'next/image';

export default function CarouselImg({ path, alt }) {
  return (
    <>
      <Image
        src={path}
        alt={alt}
        width={300}
        height={100}
        className='max-w-none w-auto h-full'
        style={{ objectFit: 'contain', objectPosition: 'center' }}
        unoptimized
      />
    </>
  );
}
