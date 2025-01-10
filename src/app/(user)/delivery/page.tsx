import Content from '@/app/(user)/components/content';

export default function Delivery() {
  return (
    <>
      <div className='bg-black _bg-neutral-800 text-white m-0 p-0 flex w-full h-screen justify-center items-center'>
        <h1 className='bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500'>
          유통사 소개 페이지
        </h1>
      </div>
      <Content />
    </>
  );
}
