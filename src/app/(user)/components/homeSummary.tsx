function Card({ gradients, text, rounded = 'rounded-3xl' }) {
  return (
    <>
      <div className='relative group'>
        {/* 그라디언트 블러 효과 */}
        <div
          className={`absolute -inset-0.5 ${gradients} ${rounded} blur-sm _opacity-0 transition-all duration-500 ease-in-out _group-hover:blur-xl`}
        ></div>

        {/* 버튼 */}
        <div
          className={`relative flex justify-center items-center w-[260px] h-[180px] ${rounded} bg-[#0a0a0a] transition-all duration-500 ease-in-out overflow-hidden`}
        >
          {/* 내부 그라디언트 배경 */}
          <div
            className={`absolute inset-0 ${gradients} _opacity-0 _group-hover:opacity-100 transition-opacity duration-500`}
          ></div>

          {/* 콘텐츠 */}
          <div
            className={`relative z-10 flex flex-col justify-center items-center w-[257px] h-[177px] bg-[#0a0a0a]   ${rounded}  _group-hover:bg-[#f0f0f0] text-[#f2f2f2] _group-hover:text-black text-center text-[24px] transition-all duration-500 ease-in-out`}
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
      <div className='flex w-screen h-full _h-screen _bg-lime-300 justify-center items-center  '>
        <div className='w-full max-w-[1200px] grid grid-cols-3 _border-1 _gap-10 justify-items-center m-20'>
          <Card
            gradients='bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA]'
            text={
              <span>
                공간 음향
                <br />
                전문 음원 유통
              </span>
            }
          />
          <Card
            gradients='bg-gradient-to-r from-[#0074FD] _from-[#00E8EA] via-[#00E8EA] _via-[#f8e715] _to-[#f8e715] to-[#ADFF3E]'
            text={
              <span>
                다양한
                <br />
                프로모션
              </span>
            }
          />
          <Card
            gradients='bg-gradient-to-r from-[#ADFF3E] via-[#F8E715] to-[#FF73E6]'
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
