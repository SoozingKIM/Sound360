import GoToDistribute from './goToDistribute';
import EmailCopyBtn from './emailCopyBtn';
import HomePromotionList from './homePromotionList';
import DspCarousel from './dspCarousel';
import HomeContentsSpatial from './homeContentsSpatial';

export default function HomeContents() {
  return (
    <>
      <div className='flex flex-col w-screen h-full'>
        <section>
          <div className='flex w-screen justify-center items-center'>
            <div className='flex flex-col w-full max-w-[1200px] text-center'>
              <section className='h-screen flex justify-center items-center my-32 px-[60px]'>
                <HomeContentsSpatial />
              </section>
              <section className='w-full h-screen'>
                <div className='py-20 rounded-3xl  _shadow-[10px_10px_18px_#363636,-10px_-10px_18px_#373737]'>
                  <h1 className={`text-title mb-10`}>다양한 프로모션</h1>
                  <p className={`text-content pb-12 font-thin`}>
                    아티스트를 생각하는 다양한 프로모션을 진행하고요 어쩌고
                    저쩌고 내용들 막 있습니다.
                  </p>
                  <HomePromotionList />
                </div>
              </section>
              <div className='h-screen flex justify-center items-center flex-col py-20 mb-32 '>
                <h1 className={`text-title mb-10`}>선급 & 투자 유통 진행</h1>
                <p className={`text-content font-thin`}>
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
          <div className='flex w-screen justify-center items-center'>
            <div className='flex flex-col w-full max-w-[1440px] h-screen items-center pt-20 '>
              <h1 className={`text-title mb-20`}>
                국내, 해외 120여 개 플랫폼에 유통
              </h1>
              <DspCarousel />
            </div>
          </div>
        </section>
        <section className='z-[100]'>
          <GoToDistribute />
        </section>
      </div>
    </>
  );
}
