import AlbumGallery from '@/app/[locale]/(user)/components/albumGallery';

// export const runtime = 'edge';

export default function Album() {
  return (
    <>
      <div className='w-auto bg-black text-white m-0 p-0 flex justify-center items-center h-auto min-h-screen'>
        <AlbumGallery />
      </div>
    </>
  );
}
