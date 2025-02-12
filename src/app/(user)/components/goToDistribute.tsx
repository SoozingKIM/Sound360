import GoToDistributeBtn from './goToDistributeBtn';

export default function GoToDistribute() {
  return (
    <>
      <div className='h-screen w-full flex justify-center items-center px-6 bg-black'>
        <div className='flex flex-col justify-center items-center pt-10 px-16 sm:scale-100 scale-85 '>
          <div className='text-center'>
            <h1 className='text-[60px] mb-10 font-bold'>
              음원 유통은 SOUND360
            </h1>
            <p className='mb-14 text-[20px] text-gray-400 '>
              당신의 소중한 작업물 <br /> 유통은 SOUND360과 함께 하세요.
            </p>
          </div>
          <GoToDistributeBtn />
        </div>
      </div>
    </>
  );
}
