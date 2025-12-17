import Image from 'next/image';
import { FaYoutube } from 'react-icons/fa';
import { SiDolby } from 'react-icons/si';
import { TbLivePhotoFilled } from 'react-icons/tb';

const title =
  'text-[#858585] 2md:text-[24px] sm:text-[20px] text-[18px] _bg-black ';
const promotion = `text-black font-bold lg:text-[50px] 2md:text-[44px] sm:text-[40px] text-[32px] _font-noto_sans_kr }`;
const detailText = 'text-[14px]';
const detailText_jp = 'text-[19px]';

export function DolbyPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center bg-[#0e0e0e] border-2 border-[#ffffff9c] transition-all duration-500'>
        <div className='relative h-full w-full z-0 inset-0 m-auto overflow-hidden'>
          <div className='absolute inset-0 m-auto w-full h-full overflow-hidden bg-white  transform scale-[1] blur-[130px]'>
            <div
              className='absolute w-full h-full inset-0 m-auto bg-gradient-to-r animate-spinGradients'
              style={{
                background:
                  'conic-gradient(from 0deg,#3B1C32,#2E073F,#750E21 ,#7A1CAC,#21294C,#070739)',
              }}
            ></div>
          </div>
          <div
            className={`${title} h-full relative z-10 flex flex-col justify-center items-center `}
          >
            <div className='p-4 pb-5'>
              <p className={`${title} flex items-center`}>
                <SiDolby className='mr-2' color='black' />
                Dolby Atmos Music
              </p>
            </div>
            <div
              className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[32px]' : '2md:text-[44px] md:text-[36px] text-[32px]'} leading-tight text-white `}
            >
              <p>{t('dolby.title')}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function DolbyPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {t.rich('dolby.detail', {
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}

export function ReferralPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center relative sm:px-10 px-3 lg:pb-32 md:pb-28 pb-10'>
        <div className={`${title} p-4 pb-5`}>
          <p>Referral Program</p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[34px]' : '2md:text-[44px] text-[36px]'} leading-tight`}
        >
          <p>{t('referral.title')}</p>
        </div>

        {/* White Box */}
        <div className='absolute w-full bottom-0 left-0 right-0 md:px-10 sm:px-4 px-'>
          <div className='relative w-full h-auto aspect-[4/1] '>
            <Image
              src='/image/hands-shadow.webp'
              alt='hands'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export function ReferralPromotionDetail({ t, locale }) {
  return (
    <>
      <div className='flex flex-col'>
        <div className='w-full h-full flex flex-col justify-center items-center mb-3'>
          <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
            {t.rich('referral.detail', {
              br: (chunks) => (
                <span className='whitespace-nowrap'>{chunks}</span>
              ),
              sm: (chunks) => (
                <span className='whitespace-nowrap text-[11px]'>{chunks}</span>
              ),
            })}
          </p>
        </div>
      </div>
    </>
  );
}

export function PlatformPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-between items-center md:py-16 py-3 gap-3'>
        <div className='relative w-full 2md:h-32 h-36 _bg-white'>
          <Image
            src='/image/playlist-top-long.webp'
            alt='instagram'
            fill
            style={{ objectFit: 'contain', objectPosition: 'right bottom' }}
          />
        </div>
        <div className='flex flex-col gap-3'>
          <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
            <p>Platform Promotion</p>
          </div>
          <div
            className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': 'xl:m-1 xl:text-[45px] 2lg:text-[30px] lg:text-[24px] 2md:text-[20px]'} leading-tight text-white`}
          >
            <p>{t('platform.title')}</p>
          </div>
        </div>
        <div className='relative 2md:h-32 h-36 w-full _h-64 _bg-white'>
          <Image
            src='/image/playlist-bottom.webp'
            alt='instagram'
            fill
            style={{ objectFit: 'contain', objectPosition: 'left center' }}
          />
        </div>
      </div>
    </>
  );
}

export function PlatformPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>{t('platform.detail')}</p>
    </>
  );
}

export function KrPlatformPromotion({ t, locale }) {
  
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
          <p>Korean Platform</p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': 'xl:m-1 xl:text-[45px] 2lg:text-[30px] lg:text-[26px] 2md:text-[23px]'} leading-tight text-white`}
        >
          <p>{t('krPlatform.title')}</p>
        </div>
      </div>
    </>
  );
}

export function KrPlatformPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {t.rich('krPlatform.detail', {
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}

export function MagazinePromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
          <p>Melon, Genie Music</p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': 'xl:m-1 xl:text-[45px] 2lg:text-[30px] lg:text-[26px] 2md:text-[23px]'} leading-tight`}
        >
          <p>{t('magazine.title')}</p>
        </div>
      </div>
    </>
  );
}

export function MagazinePromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>{t('magazine.detail')}</p>
    </>
  );
}
export function SnsPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center px-3'>
        <div className='flex flex-col mb-10 gap-3'>
          <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''}  _bg-black `}>
            <p>SNS & Event</p>
          </div>
          <div
            className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': 'xl:m-1 xl:text-[45px] 2lg:text-[30px] lg:text-[26px] 2md:text-[23px]'} leading-tight text-white`}
          >
            <p>{t('sns.title')}</p>
          </div>
        </div>
        <div className='max-w-[350px] w-full grid grid-cols-3 _bg-red-300 justify-items-center xl:px-5 h-20 py-1'>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/instagram-icon.webp'
              alt='instagram'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/tiktok-icon.webp'
              alt='instagram'
              fill
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </div>
          <div className='relative w-full h-full _bg-white'>
            <Image
              src='/image/facebook-icon.webp'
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

export function SnsPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {t.rich('sns.detail', {
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}

export function PressPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 gap-3'>
        <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
          <p>Press Release</p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': 'xl:m-1 xl:text-[45px] 2lg:text-[30px] lg:text-[26px] 2md:text-[23px]'} leading-tight`}
        >
          <p>{t('press.title')}</p>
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

export function PressPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>{t('press.detail')}</p>
    </>
  );
}

export function PlaylistPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 sm:px-10 px-4 gap-3'>
        <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
          <p className='flex items-center'>
            <FaYoutube className='mr-2' color='#ff0000' />
            Youtube Playlist
          </p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : '2md:text-[44px] text-[36px]'} leading-tight`}
        >
          {t('playlist.title.1')}
          <span className='whitespace-nowrap'>{t('playlist.title.2')}</span>
        </div>
      </div>
    </>
  );
}

export function PlaylistPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {t.rich('playlist.detail', {
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}

export function SmartlinkPromotion({ t, locale }) {
  return (
    <>
      <div className={`w-full h-full flex flex-col text-black justify-between items-center pt-20  ${locale==='jp'?'xl:pt-20 md:pt-32 pt-20':'pt-20'} `}>
        <div className={`flex flex-col gap-3`}>
          <div className={`${title} ${locale==='jp'?'2md:text-[20px]':''} _bg-black `}>
            <p>Smart Link</p>
          </div>
          <div
            className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : locale==='en'? '2md:text-[44px] text-[36px]': ' xl:mx-1 xl:text-[45px] 2lg:text-[30px] lg:text-[24px] 2md:text-[20px]'} leading-tight`}
          >
            <p>{t('smartLink.title')}</p>
          </div>
        </div>
        <div className=' w-full max-w-[300px] _bg-black h-auto overflow-hidden relative aspect-[30/43]'>
          <Image
            src='/image/smartlink-iphone.webp'
            alt='smartlink'
            fill
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
          />
        </div>
      </div>
    </>
  );
}

export function SmartlinkPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>{t('smartLink.detail')}</p>
    </>
  );
}

export function AudiosphrPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex text-black items-end  px-10 _py-20  _pb-32 border-1 border-[#ffffff9c]'>
        <div className='w-full _h-full flex flex-col _justify-between items-center justify-center md:mb-20 mb-10'>
          <div className='mb-10'>
            <div className={`${title} _bg-black p-4 pb-5`}>
              <p>HMD Device Application</p>
            </div>

            <div
              className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : '2md:text-[44px] 2sm:text-[36px] text-[32px]'} leading-tight text-white `}
            >
              <p>{t('audiosphr.title')}</p>
            </div>
          </div>

          {/* White Box */}
          {/* <div className='absolute w-full bottom-0 left-0 right-0   _bg-yellow-400 px-10'> */}
          {/* Red Box */}

          <div className='relative flex justify-center _bg-yellow-400'>
            {/* <div className='relative w-full h-full'> */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 lg:-translate-y-32 -translate-y-28 md:w-[300px] sm:w-[250px] w-[200px] md:h-[250px] sm:h-[200px] h-[150px]  rounded-full bg-white opacity-50 blur-3xl animate-pulse z-10'></div>

            <Image
              src='/image/vision-pro-app.webp'
              alt='hands'
              width={500}
              height={420}
              // fill
              className='z-20 md:mb-0 mb-5 ml-10 md:w-full w-3/4'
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

export function AudiosphrPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {/* {t('audiosphr.detail')} */}
        {t.rich('audiosphr.detail', {
          a: (chunks) => (
            <a
              href='https://audiosphr.app'
              className='text-zinc-300 underline cursor-pointer'
              target='_blank'
              rel='noreferrer'
            >
              {chunks}
            </a>
          ),
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}

export function LivecoverPromotion({ t, locale }) {
  return (
    <>
      <div className='w-full h-full flex flex-col text-black justify-center items-center py-20 sm:px-10 px-4 gap-3'>
        <div className={`${title} _bg-black `}>
          <p className='flex items-center'>
            <TbLivePhotoFilled className='mr-2' />
            Live Album Art
          </p>
        </div>
        <div
          className={`${promotion} ${locale === 'ko' ? '2md:text-[48px] text-[36px]' : '2md:text-[44px] text-[36px]'} leading-tight`}
        >
          <p>{t('livecover.title')}</p>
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

export function LivecoverPromotionDetail({ t, locale }) {
  return (
    <>
      <p className={`${locale === 'jp'? detailText_jp : detailText}`}>
        {t.rich('livecover.detail', {
          br: (chunks) => <span className='whitespace-nowrap'>{chunks}</span>,
        })}
      </p>
    </>
  );
}
