import { getR2 } from '@/lib/albumGallery';
import Image from 'next/image';

export default async function TestPage() {
  const data = await getR2();
  const { photos } = data;

  return (
    <div className='w-screen h-full flex flex-col justify-center items-center'>
      <div className='grid grid-cols-3 gap-4'>
        {photos.map((image) => (
          <div key={image.key} className='relative'>
            <Image
              src={`https://pub-c3fd1521e612491a936bbcc77cc0ae86.r2.dev/${image.key}`}
              alt={image.key}
              width={256}
              height={256}
              className='object-cover'
            />
          </div>
        ))}
      </div>
    </div>
  );
}
