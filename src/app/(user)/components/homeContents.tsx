import Image from 'next/image';
import Link from 'next/link';
import GoToDistribute from './goToDistribute';
import HomeSummary from './homeSummary';
import EmailCopyBtn from './emailCopyBtn';
import HomePromotionList from './homePromotionList';
import DspCarousel from './dspCarousel';

export default function HomeContents() {
  return (
    <>
      <div className='flex flex-col w-screen _h-full '>
        <section className='w-screen h-full flex flex-col justify-center items-center _overflow-hidden snap-y snap-mandatory overflow-y-scroll _overflow-y-auto _scroll-smooth bg-cover relative'>
          <div className='absolute h-screen w-screen bg-red-500 _bg-fixed top-0 left-0  bg-no-repeat opacity-80 bg-fixed bg-[url("/image/bg-vinyl.jpg")] bg-cover bg-center'></div>
          {/* <div className='relative w-full h-full snap-always snap-center shrink-0'> */}
          <div>
            <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 text-center text-[48px] font-bold'>
              <p>
                SOUND360은
                <br />
                오디오가이의 세계 최초 공간음향 전문 유통 브랜드로,
                <br />
                돌비 애트모스 기반의 공간음향 기술을 통해
                <br />
                아티스트의 음악적 비전을 실현합니다.
              </p>
            </div>
            {/* </div> */}
            {/* <div className='w-full h-full snap-always snap-center shrink-0'> */}
            <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 bg-transparent text-center text-[48px] font-bold'>
              <p>
                SOUND360은
                <br />
                공간음향의 혁신을 통해 음악의 몰입감을 극대화하고,
                <br />전 세계 음악 팬들에게 새로운 경험을 제공합니다.
              </p>
            </div>
            {/* </div> */}
            {/* <div className='w-full h-full snap-always snap-center'> */}
            <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 text-center text-[48px] font-bold'>
              <p>
                SOUND360은
                <br />
                아티스트와 팬들이 음악으로 더욱 깊이 연결될 수 있도록
                <br />
                최상의 음질과 유통 환경을 제공합니다.
                <br />
                권리자와 아티스트를 위한 맞춤형 마케팅과 앨범 프로모션을 통해
                <br />
                수익 창출을 지원하는 혁신적인 플랫폼을 제공합니다.
              </p>
            </div>
          </div>
          {/* </div> */}
        </section>

        <section className='w-screen _h-0 bg-[#1b1b1b] relative'>
          {/* <div className='h-full w-full absolute top-0 my-20'> */}
          <HomeSummary />
          {/* </div> */}
        </section>
        <section>
          <div className='flex w-screen bg-[#000000] justify-center items-center'>
            <div className='_h-full flex flex-col w-full max-w-[1200px] _bg-lime-400 text-center'>
              <section className='h-screen flex justify-center items-center my-20 px-[60px]'>
                <div className='_h-screen w-full'>
                  <div className='_bg-slate-500 flex flex-col justify-center items-center bg-black py-20 rounded-3xl  _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
                    <h1 className='_text-6xl mb-10 text-[48px]'>
                      공간 음향 전문 음원 유통
                    </h1>
                    <p>
                      공간음향 제작사부터 이어진 SOUND360의 전문성을 음원
                      유통까지 함께하세요.
                    </p>
                    <div className='w-full max-w-[768px] h-full max-h-[800px] _bg-[#ececec] _opacity-60 mt-10 _p-20 rounded-xl justify-between '>
                      <div className='flex flex-col w-full h-full bg-[#c5c5c51f] _opacity-90 _mt-10 pt-20 rounded-md justify-center border-1 border-[#ffffff6d] '>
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
                        <div className='w-full bg-[#f6f6f6] text-black text-[16px] py-8 rounded-b-md'>
                          <p>
                            SOUND360과 유통을 함께하면
                            <br />
                            유명 K-pop 아티스트와 작업하는 SOUND360 스튜디오의
                            <br />
                            돌비 애트모스 음원 제작 무료 지원까지! 🎉
                          </p>
                          <Link href={'https://www.sound360studio.com/'}>
                            <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:bg-[#5832E4]  transition-all duration-500 bg-black mt-5 text-white'>
                              <p>SOUND360 스튜디오 구경가기 ▶︎</p>
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className='w-full h-screen'>
                <div className='_bg-slate-500 py-20 bg-black rounded-3xl  _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
                  <h1 className='_text-6xl mb-10 text-[48px]'>
                    다양한 프로모션
                  </h1>
                  <p className='pb-12'>
                    아티스트를 생각하는 다양한 프로모션을 진행하고요 어쩌고
                    저쩌고 내용들 막 있습니다.
                  </p>
                  {/* <div
                    className='grid grid-cols-3 w-full _max-w-[1200px] h-[600px] _bg-slate-400 grid-auto-rows-min px-10 '
                    style={{ gridAutoRows: 'minmax(0, 1fr)' }}
                  > */}
                  <HomePromotionList />

                  {/* <div> </div> */}
                  {/* </div> */}
                </div>
              </section>
              <div className='_bg-slate-500 py-20 mb-32'>
                <h1 className='text-[48px] mb-10'>선급 & 투자 유통 진행</h1>
                <p className='text-[16px]'>
                  선급 및 투자 유통 진행과 콘텐츠 제작 지원 프로그램을 상시
                  운영합니다.
                  <br /> SOUND360 음원 유통 서비스를 이용 중인 아티스트 뿐만
                  아니라,
                  <br /> 그 외 모든 아티스트 분들께 열린 기회를 제공합니다.
                </p>
                <EmailCopyBtn />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className='flex w-screen _h-screen justify-center items-center '>
            <div className='flex flex-col w-full max-w-[1440px] h-screen _justify-center items-center _bg-slate-500 pt-20 '>
              <h1 className='text-6xl mb-20'>
                국내, 해외 120여 개 플랫폼에 유통{' '}
              </h1>
              <DspCarousel />
              <div>
                <p></p>
              </div>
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
