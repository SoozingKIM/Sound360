'use client';

import Image from 'next/image';
import Link from 'next/link';
import GoToDistribute from './goToDistribute';

function Circle({ gradients, text, rounded = 'rounded-3xl' }) {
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

export default function HomeContents() {
  const handleCopy = () => {
    const textToCopy = 'audioguy.sound360@gmail.com';
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert('텍스트가 복사되었습니다!');
      })
      .catch((err) => {
        console.error('복사 실패:', err);
      });
  };
  return (
    <>
      <div className='flex flex-col w-screen _h-full '>
        <section>
          <div className='flex w-full justify-center items-center _bg-lime-400 _border-b-2'>
            <div className='flex justify-center items-center _w-[1200px] h-screen _bg-amber-600 text-center text-[48px] font-bold'>
              <p>
                SOUND360은 오디오가이의 <br /> 세계 최초 공간음향 전문 유통
                브랜드로, <br /> 돌비 애트모스 기반의 공간음향 기술을 통해{' '}
                <br /> 아티스트의 음악적 비전을 실현합니다.
              </p>
            </div>
          </div>
        </section>
        <section>
          <div className='flex w-screen h-full _h-screen _bg-lime-300 justify-center items-center  '>
            <div className='w-full max-w-[1200px] grid grid-cols-3 _border-1 _gap-10 justify-items-center m-20'>
              <Circle
                gradients='bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA]'
                text={
                  <span>
                    공간 음향
                    <br />
                    전문 음원 유통
                  </span>
                }
              />
              <Circle
                gradients='bg-gradient-to-r from-[#0074FD] _from-[#00E8EA] via-[#00E8EA] _via-[#f8e715] _to-[#f8e715] to-[#ADFF3E]'
                text={
                  <span>
                    다양한
                    <br />
                    프로모션
                  </span>
                }
              />
              <Circle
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
        </section>
        <section>
          <div className='flex w-screen _h-full _bg-lime-300 justify-center items-center'>
            <div className='_h-full w-full max-w-[1200px] _bg-lime-400 text-center'>
              <div className='_bg-slate-500 flex flex-col justify-center items-center py-20'>
                <h1 className='_text-6xl mb-10 text-[48px]'>
                  공간 음향 전문 음원 유통
                </h1>
                <p>
                  공간음향 제작사부터 이어진 SOUND360의 전문성을 음원 유통까지
                  함께하세요.
                </p>
                <div className='w-full max-w-[768px] h-full max-h-[800px] _bg-[#ececec] _opacity-60 mt-10 _p-20 rounded-xl justify-between '>
                  <div className='flex flex-col w-full _max-w-[786px] h-full bg-[#c5c5c51f] _opacity-90 _mt-10 pt-20 rounded-md justify-center border-1 border-[#ffffff6d] '>
                    <div className='flex w-full _bg-yellow-700 px-20 py-20 pt-3'>
                      <div className='relative w-full h-auto aspect-[3.3/1] _bg-yellow-300 _px-20 opacity-95'>
                        <Image
                          src='/image/sound360-albums-shadow.png'
                          alt='sound360 casestudy'
                          fill
                          style={{
                            objectFit: 'contain',
                            objectPosition: 'center bottom',
                          }}
                        />
                      </div>
                    </div>
                    <div className='w-full _h-full bg-[#f6f6f6] text-black text-[16px] py-8 rounded-b-md'>
                      <p>
                        SOUND360과 유통을 함께하면
                        <br />
                        유명 K-pop 아티스트와 작업하는 SOUND360 스튜디오의
                        <br />
                        돌비 애트모스 음원 제작 무료 지원까지! 🎉
                      </p>
                      <Link
                        href={'https://www.sound360studio.com/'}
                        // className='absolute -translate-y-1/2 -translate-x-1/2'
                      >
                        <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:bg-[#5832E4]  transition-all duration-500 bg-black mt-5 text-white'>
                          <p>SOUND360 스튜디오 구경가기 ▶︎</p>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className='_bg-slate-500 py-20'>
                <h1 className='_text-6xl mb-10 text-[48px]'>다양한 프로모션</h1>
                <p className='pb-12'>
                  아티스트를 생각하는 다양한 프로모션을 진행하고요 어쩌고 저쩌고
                  내용들 막 있습니다.
                </p>
                <div
                  className='grid grid-cols-3 w-full _max-w-[1200px] h-[600px] _bg-slate-400 grid-auto-rows-min '
                  style={{ gridAutoRows: 'minmax(0, 1fr)' }}
                >
                  <div className='w-full  bg-zinc-500 bg-[#A995F3] _border-1 rounded-tl-3xl'>
                    <p>돌비 애트모스 무료 제작</p>
                  </div>
                  <div className='w-full  bg-zinc-600 bg-[#8D72EF] _border-1'>
                    <p>추천인 제도</p>
                  </div>
                  <div className='w-full  bg-zinc-700 bg-[#5832E4] _border-1 rounded-tr-3xl'>
                    <p>음원 플랫폼 홍보</p>
                  </div>
                  <div className='w-full  bg-zinc-300 bg-[#E5DBFB] text-black border-1 rounded-bl-3xl'>
                    <p>소셜 미디어 홍보</p>
                  </div>
                  <div className='w-full  bg-zinc-400 bg-[#C6B8F7] text-black border-1'>
                    <p>유튜브 Playlist</p>
                  </div>
                  <div className='flex flex-col w-full h-full _bg-slate-300 text-white justify-center '>
                    <div className='_bg-white mb-8 '>
                      <p>
                        더 많은 프로모션과
                        <br />
                        자세한 내용을 알고싶다면?
                      </p>
                    </div>
                    <Link href={'/delivery/promotion'}>
                      <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:bg-[#00E9F5] hover:text-black transition-all duration-500'>
                        <p>모든 프로모션 보러가기 ▶︎</p>
                      </button>
                    </Link>
                  </div>
                  {/* <div> </div> */}
                </div>
              </div>
              <div className='_bg-slate-500 py-20 mb-32'>
                <h1 className='text-[48px] mb-10'>선급 & 투자 유통 진행</h1>
                <p className='text-[16px]'>
                  선급 및 투자 유통 진행과 콘텐츠 제작 지원 프로그램을 상시
                  운영합니다.
                  <br /> SOUND360 음원 유통 서비스를 이용 중인 아티스트 뿐만
                  아니라,
                  <br /> 그 외 모든 아티스트 분들께 열린 기회를 제공합니다.
                </p>
                <button
                  className='px-8 py-3 border-1 rounded-full cursor-pointer hover:bg-[#ADFF3E] hover:text-black  transition-all duration-500'
                  onClick={handleCopy}
                >
                  <p>문의 하러 가기 📋</p>
                  {/* 클릭하면 이메일 주소 복사되고 토스트 ui 뜨게 */}
                </button>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className='flex w-screen _h-screen justify-center items-center '>
            <div className='flex flex-col w-full max-w-[1200px] h-screen _justify-center items-center _bg-slate-500 pt-20 '>
              <h1 className='text-6xl'>국내, 해외 120여 개 플랫폼에 유통 </h1>
            </div>
          </div>
        </section>
        <section>
          <div className='flex justify-center h-screen w-full _bg-slate-300 px-6'>
            <GoToDistribute />
          </div>
        </section>
      </div>
    </>
  );
}
