// 'use client';
import ProcessCard from './processCard';

export default function ProcessList() {
  return (
    <>
      <div className='2lg:flex 2lg:flex-nowrap grid 2md:grid-cols-3 2sm:grid-cols-2 grid-cols-1 gap-[16px] w-screen  max-w-[1280px] justify-center'>
        <ProcessCard
          step={1}
          title={'유통 신청 접수'}
          color={'bg-purple'}
          description={[
            "아래의 '음원 유통 신청하기'를",
            '작성 후 제출 해주세요.',
          ]}
        />
        <ProcessCard
          step={2}
          title={'발매 승인 & 계약'}
          color={'bg-mint'}
          description={[
            '제출된 내용을 담당자 확인 후,',
            '발매 승인과 계약 체결이 이루어집니다.',
          ]}
        />
        <ProcessCard
          step={3}
          title={'발매 자료 준비'}
          color={'bg-white'}
          description={[
            '앨범 자료 수급 및 확인,',
            '발매 일자와 시간 협의를 진행합니다.',
          ]}
        />
        <ProcessCard
          step={4}
          title={'음원 발매'}
          color={'bg-green'}
          description={[
            '충분한 발매 자료 검수 이후',
            '음원 발매가 이루어집니다.',
          ]}
        />
        <ProcessCard
          step={5}
          title={'서비스 모니터링'}
          color={'bg-yellow'}
          description={[
            '음원 발매 이후의',
            '서비스 진행 상황이 모니터링 됩니다.',
          ]}
        />
        <ProcessCard
          step={6}
          title={'정산'}
          color={'bg-pink'}
          description={[
            '첫 정산금 발생 시, 정산 사이트 안내',
            '이후 정산은 분기별로 진행됩니다.',
          ]}
        />
      </div>
    </>
  );
}
