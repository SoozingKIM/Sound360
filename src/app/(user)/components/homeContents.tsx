import GoToDistribute from './goToDistribute';
import HomeSummary from './homeSummary';
import EmailCopyBtn from './emailCopyBtn';
import HomePromotionList from './homePromotionList';
import DspCarousel from './dspCarousel';
import HomeIntro from './homeIntro';
import HomeContentsSpatial from './homeContentsSpatial';

export default function HomeContents() {
  return (
    <>
      <div className='flex flex-col w-screen h-full snap-y snap-mandatory '>
        {/* <section 
        // className='w-screen h-screen flex flex-col justify-center items-center snap-y snap-mandatory overflow-y-scroll relative '
        >
          <div className='w-auto h-full snap-start snap-always'>
          <HomeIntro />
          </div>
        </section> */}

        <section className='w-screen _h-0 bg-[#1b1b1b] relative'>
          {/* <div className='h-full w-full absolute top-0 my-20'> */}
          {/* <HomeSummary /> */}
          {/* </div> */}
        </section>
        <section>
          <div className='flex w-screen bg-[#000000] justify-center items-center'>
            <div className='_h-full flex flex-col w-full max-w-[1200px] _bg-lime-400 text-center'>
              <section className='h-screen flex justify-center items-center my-20 px-[60px]'>
                <HomeContentsSpatial />
              </section>
              <section className='w-full h-screen'>
                <div className='_bg-slate-500 py-20 _bg-black rounded-3xl  _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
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
              <div className='_w-screen h-screen flex justify-center items-center flex-col _bg-slate-500 py-20 mb-32 _bg-black'>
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
          <div className='flex w-screen _h-screen justify-center items-center _bg-black'>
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
          <div className='flex justify-center h-screen w-full _bg-slate-300 px-6 bg-black'>
            <GoToDistribute />
          </div>
        </section>
      </div>
    </>
  );
}
