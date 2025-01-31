import Image from 'next/image';
import { FaYoutube } from 'react-icons/fa';
import { SiDolby } from 'react-icons/si';

const title = 'text-[#858585] text-[24px] _bg-black ';
const promotion = 'text-black text-[48px] font-bold';
const detailText = 'text-[14px]';

export function DolbyPromotion() {
  return (
    <>
      <div className=' w-full h-full flex flex-col text-black justify-center items-center _p-20 bg-[#0e0e0e] border-2 border-[#ffffff9c] _rounded-xl transition-all duration-500'>
        <div className='relative h-full w-full z-0 inset-0 m-auto overflow-hidden _rounded-xl'>
          <div className='_rounded-3xl absolute inset-0 m-auto w-full h-full _min-w-[1000px] overflow-hidden bg-white  transform scale-[1] blur-[130px]'>
            <div
              className='absolute w-full h-full inset-0 m-auto bg-gradient-to-r animate-spinGradients'
              style={{
                background:
                  'conic-gradient(from 0deg,#3B1C32,#2E073F,#750E21 ,#7A1CAC,#21294C,#070739)',
              }}
            ></div>
          </div>
          <div
            className={`${title} _bg-black h-full relative z-10 flex flex-col justify-center items-center `}
          >
            <div className='_bg-black p-4 pb-5'>
              <p className='text-2xl flex items-center'>
                <SiDolby className='mr-2' color='black' />
                Dolby Atmos Music
              </p>
            </div>
            <div className={`${promotion} leading-tight text-white `}>
              <p>
                선명한 다차원 사운드 <br /> 돌비 애트모스 무료 제작
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function DolbyPromotionDetail() {
  return (
    <>
      <p className={`${detailText}`}>
        유통사 최초. SOUND360만의 특별한 아티스트 지원 혜택.
        <br />
        돌비 애트모스 무료 제작을 통해 곡에 몰입감을 더하고,
        <br />
        프리미엄 사운드 경험을 제공합니다.
        <br />
        <br />
        공간음향을 적용한 음원은 글로벌 플랫폼에서
        <br />
        별도 태그 지원과 추천 알고리즘 강화 혜택을 받을 수 있습니다.
      </p>
    </>
  );
}

export function ReferralPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center relative px-10 pb-32'>
        <div className={`${title} _bg-black p-4 pb-5`}>
          <p>Referral Program</p>
        </div>
        <div className={`${promotion} leading-tight`}>
          <p>
            동료를 초대하고 <br /> 결실을 함께 가져요.
          </p>
        </div>

        {/* White Box */}
        <div className='absolute w-full  bottom-0 left-0 right-0   _bg-yellow-400 px-10'>
          {/* Red Box */}
          {/* <div className='absolute w-full  _bg-red-600 overflow-hidden mx-auto'> */}
          <div className='relative w-full  h-auto aspect-[4/1] '>
            <Image
              src='/image/hands-shadow.png'
              alt='hands'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
          {/* </div> */}
        </div>
      </div>
    </>
  );
}

export function ReferralPromotionDetail() {
  return (
    <>
      <div className='flex flex-col'>
        <div className='w-full h-full flex flex-col _text-black justify-center items-center mb-3'>
          <p className={`${detailText}`}>
            SOUND 360은 아티스트와 협력사들이 새로운 아티스트를 추천하고 함께
            성장할 수 있도록 <br /> 추천 프로그램 (Referral Program)을 운영하고
            있습니다.
            <br />이 프로그램은 추천인에게 보상 혜택을 제공함과 동시에, 아티스트
            간 상호 협력을 통해 음악 생태계를 확장하는 것을 목표로 합니다.
          </p>
        </div>
        <div
          className={`w-full h-full flex flex-col _text-black justify-center items-center ${detailText}>`}
        >
          <p>추천 프로그램 참여 방법</p>
          <p>1. 추천 할 아티스트가 추천코드 발급받기</p>
          <p>2. 추천받은 아티스트에게 전달</p>
          <p>3. 추천받은 아티스트 가입 및 계약</p>
          <p>4. 보상 지급</p>
        </div>
      </div>
    </>
  );
}

export function PlatformPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-between items-center py-16 gap-3'>
        <div className='relative w-full h-32 _bg-white'>
          <Image
            src='/image/playlist-top.png'
            alt='instagram'
            fill
            style={{ objectFit: 'contain', objectPosition: 'right bottom' }}
          />
        </div>
        <div className='flex flex-col gap-3'>
          <div className={`${title} _bg-black `}>
            <p>Platform Promotion</p>
          </div>
          <div className={`${promotion} leading-tight text-white`}>
            <p>
              Playlist
              <br />
              Pitching
            </p>
          </div>
        </div>
        <div className='relative h-32 w-full _h-64 _bg-white'>
          <Image
            src='/image/playlist-bottom.png'
            alt='instagram'
            fill
            style={{ objectFit: 'cover', objectPosition: 'left center' }}
          />
        </div>
        {/* <div className=' w-[300px] _bg-black h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function PlatformPromotionDetail() {
  return (
    <>
      <p className={`${detailText}`}>
        국내 및 글로벌 주요 플랫폼
        <br /> Spotify, Apple Music, Melon, Genie 등 <br />
        국내외 플랫폼에 적합한 플레이리스트 피칭을 제안
      </p>
    </>
  );
}

export function KrPlatformPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} _bg-black `}>
          <p>Korean Platform</p>
        </div>
        <div className={`${promotion} leading-tight text-white`}>
          <p>
            주요 배너 및<br />
            페이지 노출 제안
          </p>
        </div>
        {/* <div className=' w-[300px] _bg-black h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function KrPlatformPromotionDetail() {
  return (
    <>
      <p className={`${detailText}`}>
        주요 음원 플랫폼에서 <br />
        배너 및 페이지 노출 기회 제공
      </p>
    </>
  );
}

export function MagazinePromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} _bg-black `}>
          <p>Melon, Genie Music</p>
        </div>
        <div className={`${promotion} leading-tight`}>
          <p>매거진 제안</p>
        </div>
        {/* <div className=' w-[300px] _bg-black h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function MagazinePromotionDetail() {
  return (
    <>
      <p className={`${detailText}`}>
        아티스트의 음악적 비전, 앨범 제작 과정,
        <br /> 곡 해석 등을 다룬 콘텐츠 제작을 제안합니다.
        <br />
        플랫폼 이용자들에게 곡에 대한 흥미와 연결감을 제공하며, <br />
        팬덤 형성에 기여합니다.
      </p>
    </>
  );
}
export function SnsPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center px-3'>
        <div className='flex flex-col mb-10 gap-3'>
          <div className={`${title} _bg-black `}>
            <p>SNS & Event</p>
          </div>
          <div className={`${promotion} leading-tight  text-white`}>
            <p>
              소셜 미디어로
              <br />
              다각도의 홍보를.
            </p>
          </div>
        </div>
        <div className='max-w-[350px] w-full grid grid-cols-3 _bg-red-300 justify-items-center xl:px-5 h-20 py-1'>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/instagram-icon.png'
              alt='instagram'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/tiktok-icon.png'
              alt='instagram'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/facebook-icon.png'
              alt='instagram'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
        </div>
        {/* <div className=' w-[300px] bg-black opacity-30 h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function SnsPromotionDetail() {
  return (
    <>
      <p>
        인스타그램, 틱톡, 페이스북 등 <br />
        소셜 미디어에서의 곡 홍보
      </p>
    </>
  );
}

export function PressPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} _bg-black `}>
          <p>Press Release</p>
        </div>
        <div className={`${promotion} leading-tight`}>
          <p>
            나의 발매 소식을 <br /> 뉴스기사로 알려요.
          </p>
        </div>
        {/* <div className=' w-[300px] bg-black opacity-30 h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function PressPromotionDetail() {
  return (
    <>
      <p>
        아티스트의 음악적 비전과
        <br /> 앨범의 주요 메시지를 효과적으로 전달.
        <br /> 앨범 제작 과정, 트랙 하이라이트, 협업 아티스트 등<br /> 핵심 정보
        포함
      </p>
    </>
  );
}

export function PlaylistPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center p-20 gap-3'>
        <div className={`${title} _bg-black `}>
          <p className='flex items-center'>
            <FaYoutube className='mr-2' color='#ff0000' />
            Youtube Playlist
          </p>
        </div>
        <div className={`${promotion} leading-tight`}>
          <p>유명 플레이리스트 채널에 나의 곡이!</p>
        </div>
        {/* <div className=' w-[300px] _bg-black h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function PlaylistPromotionDetail() {
  return (
    <>
      <p>
        유튜브 내 인기 음악 플레이리스트 채널과의 협력을 통해
        <br />
        곡이 플레이리스트에 포함될 수 있도록 지원.
        <br />
        유튜브의 광범위한 사용자 기반을 활용하여
        <br />
        신규 청중과의 접점을 확대.
        <br />
        플레이리스트를 통해 음원의 재생 횟수와 인지도를 동시에 상승.
      </p>
    </>
  );
}

export function SmartlinkPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-between items-center pt-20 '>
        <div className='flex flex-col gap-3'>
          <div className={`${title} _bg-black `}>
            <p>Smart Link</p>
          </div>
          <div className={`${promotion} leading-tight`}>
            <p>
              바로 가기 <br /> 나의 앨범
            </p>
          </div>
        </div>
        <div className=' w-full max-w-[300px] _bg-black h-auto overflow-hidden relative aspect-[30/43]'>
          <Image
            src='/image/smartlink-iphone.png'
            // width={300}
            // height={1000}
            alt='smartlink'
            fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
          />
        </div>
      </div>
    </>
  );
}

export function SmartlinkPromotionDetail() {
  return (
    <>
      <p>스마트링크 프로모션 세부내용</p>
    </>
  );
}

export function AudiosphrPromotion() {
  return (
    <>
      <div className='w-full h-full flex text-black _justify-center items-end _relative px-10 _py-20  _pb-32 border-1 border-[#ffffff9c] _rounded-md _bg-sky-700'>
        <div className='w-full _h-full flex flex-col _justify-between _justify-center _bg-fuchsia-300 mb-20'>
          <div className='mb-10'>
            <div className={`${title} _bg-black p-4 pb-5`}>
              <p>HMD Device Application</p>
            </div>

            <div className={`${promotion} leading-tight text-white `}>
              <p>눈과 함께 즐기는 나의 곡.</p>
            </div>
          </div>

          {/* White Box */}
          {/* <div className='absolute w-full bottom-0 left-0 right-0   _bg-yellow-400 px-10'> */}
          {/* Red Box */}

          <div className='relative  flex justify-center _items-center _w-full  _h-auto _aspect-[3/2] _bg-yellow-400'>
            {/* <div className='relative w-full h-full'> */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-32 w-[300px] h-[250px] rounded-full bg-white opacity-50 blur-3xl animate-pulse z-10'></div>

            <Image
              src='/image/vision-pro-app.png'
              alt='hands'
              width={520}
              height={420}
              // fill
              className='z-20'
              style={{ objectFit: 'contain', objectPosition: 'center top' }}
            />
            {/* </div> */}
            {/* </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export function AudiosphrPromotionDetail() {
  return (
    <>
      <p className={`${detailText}`}>
        비전프로 앱 Audiosphr에 곡이 업로드됩니다.
      </p>
    </>
  );
}

export function LivecoverPromotion() {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center p-20 gap-3'>
        <div className={`${title} _bg-black `}>
          <p>Live Album Cover</p>
        </div>
        <div className={`${promotion} leading-tight`}>
          <p>주요건 - 라이브 커버 제작</p>
        </div>
        {/* <div className=' w-[300px] _bg-black h-[430px] overflow-hidden'>
          <Image
            src='/image/smartlink-iphone.png'
            width={300}
            height={1000}
            alt='smartlink'
          />
        </div> */}
      </div>
    </>
  );
}

export function LivecoverPromotionDetail() {
  return (
    <>
      <p>스마트링크 프로모션 세부내용</p>
    </>
  );
}
