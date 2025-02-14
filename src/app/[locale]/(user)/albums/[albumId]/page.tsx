import { getAlbumDetail } from '@/lib/albumGallery';
import Image from 'next/image';
import Link from 'next/link';

export default async function AlbumDetail({
  params: { albumId },
}: {
  params: { albumId: number };
}) {
  const album = await getAlbumDetail(albumId);
  return (
    <>
      <div className='flex flex-col h-screen justify-center items-center'>
        <h1>hello {albumId}</h1>
        <p>{album.title}</p>
        <Image alt={album.title} width={600} height={600} src={album.url} />
        <Link href='./' className='btn-primary'>
          Close
        </Link>
      </div>
    </>
  );
}
