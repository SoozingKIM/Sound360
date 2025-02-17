import { getD1Detail } from '@/lib/albumGallery';
import Image from 'next/image';
import Link from 'next/link';

// export const runtime = 'edge';

export default async function AlbumDetail({
  params: { albumId },
}: {
  params: { albumId: number };
}) {
  const { album } = await getD1Detail(albumId);
  return (
    <>
      <div className='flex flex-col h-auto justify-center items-center'>
        <h1>hello {albumId}</h1>
        <p>{album.album_title}</p>
        <Image
          alt={album.album_title}
          width={600}
          height={600}
          src={album.image_url}
        />
        <Link href='./' className='btn-primary'>
          Close
        </Link>
      </div>
    </>
  );
}
