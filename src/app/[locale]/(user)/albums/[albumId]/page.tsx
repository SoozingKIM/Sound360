import { getD1Detail } from '@/lib/albumGallery';
import Image from 'next/image';
import Link from 'next/link';
import { IoIosArrowRoundForward } from 'react-icons/io';
// export const runtime = 'edge';

export default async function AlbumDetail({
  params: { albumId },
}: {
  params: { albumId: number };
}) {
  const { album } = await getD1Detail(albumId);
  return (
    <>
      <div className='flex h-screen w-auto justify-center items-center '>
        <div className='flex flex-col relative h-[50vh] w-full justify-center items-center _bg-slate-500'>
          <div className='grid sm:grid-cols-2 grid-cols-1 w-2/3 h-full items-center content-center'>
            <div className='w-full h-full _bg-slate-600'>
              <div className='flex flex-col justify-center items-end h-auto'>
                <div
                  className='relative w-[320px] h-[320px] rounded-lg mb-1 overflow-hidden shadow-lg'
                  style={{ aspectRatio: '1 / 1' }}
                >
                  <Image
                    src={album.image_url}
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
              <div className='flex flex-col justify-center sm:items-start items-center pl-10 gap-2'>
                <h1 className='text-3xl line-clamp-2 text-left'>
                  {album.album_title}
                </h1>
                <h3 className='text-2xl'>{album.artist_name}</h3>
                <p>{album.release_date}</p>
              </div>
            </div>
            <Link
              href='./'
              className='flex justify-center items-center mt-20 rotate-180 w-16 h-16 rounded-full bg-neutral-500/35'
            >
              <IoIosArrowRoundForward className='w-10 h-10' />
            </Link>
          </div>
          {/* <div className='grid grid-cols-2 _bg-slate-600 h-auto '>
            <div className='flex flex-col justify-center items-end h-auto'>
              <div
                className='relative w-[300px] h-[300px] rounded-lg mb-1 overflow-hidden shadow-lg bg-gray-800 '
                style={{ aspectRatio: '1 / 1' }}
              >
                <Image
                  src={album.image_url}
                  alt={album.album_title}
                  fill
                  priority
                  className='object-cover w-full h-full'
                />
                <div className='absolute inset-0 rounded-lg bg-gradient-to-b from-white/5 to-transparent pointer-events-none' />
                <div className='absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 pointer-events-none blur-[2px]' />
                <div className='absolute inset-0 rounded-lg border-[2px] border-white/5 shadow-inner' />
              </div>

              <Link href='./' className='btn-primary'>
                Close
              </Link>
            </div>
            <div className='flex flex-col justify-center items-start h-screen _bg-slate-800 h-auto'>
              <div className='flex flex-col justify-center items-start pl-10 gap-4'>
                <h1 className='text-4xl'>{album.album_title}</h1>
                <h3 className='text-2xl'>{album.artist_name}</h3>
                <p>{album.release_date}</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
}
