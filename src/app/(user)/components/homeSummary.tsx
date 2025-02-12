function Card({ gradients, text, rounded = 'rounded-3xl' }) {
  return (
    <>
      <div className='relative group'>
        <div
          className={`absolute -inset-0.5 ${gradients} ${rounded} blur-sm transition-all duration-500 ease-in-out`}
        ></div>
        <div
          className={`relative flex justify-center items-center lg:w-[270px] lg:h-[180px] w-[210px] h-[140px] ${rounded} bg-[#0a0a0a] transition-all duration-500 ease-in-out overflow-hidden`}
        >
          <div
            className={`absolute inset-0 ${gradients} transition-opacity duration-500`}
          ></div>
          <div
            className={`relative z-10 flex flex-col justify-center items-center lg:w-[267px] lg:h-[177px] w-[207px] h-[137px] bg-[#101010] ${rounded} text-[#f2f2f2] text-center lg:text-[20px] text-[17px] transition-all duration-500 ease-in-out`}
          >
            {text}
          </div>
        </div>
      </div>
    </>
  );
}

export default function HomeSummary() {
  return (
    <>
      <div className='flex w-screen h-full _h-screen justify-center items-center'>
        <div className='w-full max-w-[1200px] grid md:grid-cols-3 grid-cols-1 md:gap-0 gap-10 justify-items-center xl:m-20 lg:m-10 m-6'>
          <Card
            gradients='bg-gradient-to-r from-pink via-blue to-mint text-[9px]'
            text={
              <span>
                공간 음향
                <br />
                전문 음원 유통
              </span>
            }
          />
          <Card
            gradients='bg-gradient-to-r from-blue via-mint  to-green'
            text={
              <span>
                다양한
                <br />
                프로모션
              </span>
            }
          />
          <Card
            gradients='bg-gradient-to-r from-green via-yellow to-pink'
            text={
              <span>
                선급 & 투자
                <br />
                유통 진행
              </span>
            }
          />
        </div>
      </div>
    </>
  );
}
