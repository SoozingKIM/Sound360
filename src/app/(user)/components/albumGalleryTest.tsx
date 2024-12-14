import Image from 'next/image';
import { getAlbums } from '@/lib/albumGallery';
import Link from 'next/link';

export default async function AlbumGalleryTest() {
  const data = await getAlbums();
  return (
    <div className='_grid _grid-cols-3 flex flex-wrap gap-4 w-full h-screen '>
      {data.map(({ id, thumbnailUrl }) => (
        <Link href={`albums/${id}`} key={id}>
          <Image
            className=' aspect-[1/1] bg-amber-300 cursor-pointer'
            src={thumbnailUrl}
            width={150}
            height={150}
            alt='photos'
          ></Image>
        </Link>
      ))}
    </div>
  );
}
