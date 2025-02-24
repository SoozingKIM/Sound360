import Modal from '@/app/[locale]/(user)/components/modal';
import { getD1Detail } from '@/lib/albumGallery';

// export const runtime = 'edge';

import Image from 'next/image';
// import Link from 'next/link';

export default async function AlbumDetailIntercept({
  params: { albumId },
}: {
  params: { albumId: string };
}) {
  const { album } = await getD1Detail(albumId);
  console.log(album);
  if (!album) {
    return <div>앨범을 찾을 수 없습니다.</div>;
  }

  return (
    <Modal>
      {/* <div className='flex flex-col h-screen justify-center items-center'> */}
      <div className='flex flex-col h-full justify-center items-center text-[#000000] m-5'>
        <h1 className='font-sans text-xl'>{album.album_title}</h1>
        <h2 className='font-sans text-[#7d7d7d] text-lg'>
          {album.artist_name}
        </h2>
        <p className='text-[#171717] text-xs my-1'>{album.release_date}</p>
        <div className='rounded-lg relative lg:w-[520px] lg:h-[520px] md:w-[420px] md:h-[420px] w-[300px] h-[300px] sm:my-4 mt-4 shadow-lg'>
          <Image
            alt={album.album_title}
            fill
            src={album.image_url}
            className='rounded-lg object-contain border-1 border-[#00000012]'
          />
          <div className='absolute inset-0 rounded-lg bg-gradient-to-b from-white/5 to-transparent pointer-events-none' />
          <div className='absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 pointer-events-none blur-[2px]' />
        </div>
      </div>
      {/* <Link href='./' className='btn-primary'>
        Close
      </Link> */}
      {/* </div> */}
    </Modal>
  );
}
