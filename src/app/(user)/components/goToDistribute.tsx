import GoToDistributeBtn from './goToDistributeBtn';

export default function GoToDistribute() {
  return (
    <>
      <div className='flex flex-col justify-center items-center pt-10'>
        <div className='text-center'>
          <h1 className='text-[60px] font-bold '>
            <div className='mb-10'>
              <p>음원 유통은 SOUND360</p>
            </div>
          </h1>
          <p className='mb-14 text-[24px] text-gray-400 font-bold'>
            당신의 소중한 작업물 <br /> 유통은 SOUND360과 함께 하세요.
          </p>
        </div>
        <GoToDistributeBtn />
      </div>
    </>
  );
}
