import { getAlbum } from '@/lib/album';
import Image from 'next/image';
import Link from 'next/link';
import { IoIosArrowRoundForward } from 'react-icons/io';

export default async function AlbumDetail({
  params: { albumId },
}: {
  params: { albumId: string };
}) {
  const { album } = await getAlbum(albumId);
  console.log('album', album);
  return (
    <>
      <div className='flex h-screen w-auto justify-center items-center '>
        <div className='flex flex-col relative 2md:h-[50vh] h-[screen] w-full justify-center items-center _bg-slate-500'>
          <div className='grid 2md:grid-cols-2 grid-cols-1 w-2/3 h-full items-center content-center '>
            <div className='w-full h-full _bg-slate-600'>
              <div className='flex flex-col justify-center 2md:items-end items-center h-auto'>
                <div
                  className='relative sm:w-[320px] sm:h-[320px] w-[240px] h-[240px] rounded-lg mb-1 overflow-hidden shadow-lg'
                  style={{ aspectRatio: '1 / 1' }}
                >
                  <Image
                    src={album.image_path}
                    alt={album.album_title}
                    fill
                    priority
                    className='object-cover w-full h-full'
                  />
                  <div className='absolute inset-0 rounded-lg bg-gradient-to-b from-white/5 to-transparent pointer-events-none' />
                  <div className='absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 pointer-events-none blur-[2px]' />
                  <div className='absolute inset-0 rounded-lg border-[2px] border-white/5 shadow-inner' />
                </div>
              </div>
            </div>
            <div className='w-full h-full _bg-slate-700'>
              <div className='flex flex-col justify-center 2md:items-start items-center sm:pl-10 pl-0 pt-10 gap-2'>
                <h1 className='sm:text-3xl text-xl line-clamp-2 text-left'>
                  {album.album_title}
                </h1>
                <h3 className='text-xl'>{album.artist_name}</h3>
                <p className='text-sm'>{album.release_date}</p>
              </div>
            </div>
            <Link
              href='./'
              className='flex justify-center items-center sm:ml-10 ml-4 mt-20 rotate-180 sm:w-16 sm:h-16 w-12 h-12 rounded-full bg-neutral-500/35'
            >
              <IoIosArrowRoundForward className='w-10 h-10' />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
