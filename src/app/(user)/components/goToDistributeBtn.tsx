import Image from 'next/image';
import Link from 'next/link';

export default function GoToDistributeBtn() {
  return (
    <>
      <Link href={'/contact'}>
        <div className='relative group'>
          {/* 그라디언트 블러 효과 */}
          <div className='absolute -inset-0.5 bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA] rounded-full blur-lg opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100'></div>

          {/* 버튼 */}
          <button className='relative flex justify-center items-center w-[260px] h-[260px] rounded-full bg-[#f2f2f2] transition-all duration-500 ease-in-out overflow-hidden'>
            {/* 내부 그라디언트 배경 */}
            <div className='absolute inset-0 bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA] opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>

            {/* 콘텐츠 */}
            <div className='relative z-10 flex flex-col justify-center items-center w-[245px] h-[245px] bg-black rounded-full text-[#f2f2f2] text-center text-[20px] font-extralight'>
              <span>
                음원 유통
                <br />
                신청하러 가기
              </span>
              <Image
                src={'/icon/arrow-goto.svg'}
                className='mt-7'
                width={130}
                height={10}
                alt='arrow'
              />
            </div>
          </button>
        </div>
      </Link>
    </>
  );
}
