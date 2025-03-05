import AlbumGallery from '@/app/[locale]/(user)/components/albumGallery';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Albums | SOUND360',
  description: 'SOUND360 Music Albums',
};

export default function Album() {
  return (
    <>
      <div className='w-auto bg-black text-white m-0 p-0 flex justify-center items-center h-auto min-h-screen'>
        <AlbumGallery />
      </div>
    </>
  );
}
