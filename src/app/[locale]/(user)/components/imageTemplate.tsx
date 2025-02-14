import { imgGet } from '@/app/[locale]/(system)/utils/imageFile';
import Image from 'next/image';

export default async function ImageTemplate() {
  const images = await imgGet();
  return (
    <>
      <div className='grid grid-cols-3 gap-4'>
        {images.map((image) => (
          <div key={image.name} className='relative'>
            <Image
              src={image.path}
              alt={image.name}
              width={256}
              height={256}
              className='object-cover'
              unoptimized
              priority
            />
          </div>
        ))}
      </div>
    </>
  );
}
