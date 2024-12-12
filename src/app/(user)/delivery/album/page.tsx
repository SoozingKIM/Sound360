import ImageGallery from '@/app/(user)/components/ImageGallery';

export default function Album() {
  return (
    <>
      <div className='bg-neutral-800 text-white m-0 p-0 flex w-full h-screen justify-center items-center'>
        <ImageGallery />
      </div>
    </>
  );
}
