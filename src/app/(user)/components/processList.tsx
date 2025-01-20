'use client';
import ProcessCard from './processCard';

export default function ProcessList() {
  // const mobile = window.innerWidth;
  const mobile = 1000;
  return (
    <>
      {mobile < 450 ? (
        <p>모바일이다..</p>
      ) : (
        <div className='2lg:flex 2lg:flex-nowrap grid 2md:grid-cols-3 2sm:grid-cols-2 grid-cols-1 gap-[16px] _bg-orange-100 w-screen  max-w-[1280px] justify-center '>
          <ProcessCard
            step={1}
            title={'신청 메일 접수'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
          <ProcessCard
            step={2}
            title={'발매 승인 & 계약'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
          <ProcessCard
            step={3}
            title={'발매 자료 준비'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
          <ProcessCard
            step={4}
            title={'음원 발매'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
          <ProcessCard
            step={5}
            title={'서비스 모니터링'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
          <ProcessCard
            step={6}
            title={'정산'}
            description={['첫 번째 줄입니다.', '두 번째 줄입니다.']}
          />
        </div>
      )}
    </>
  );
}
