import Image from 'next/image';
import Link from 'next/link';

export default function HomeContentsSpatial() {


  return <>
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
            <button className='px-8 py-3 border-1 rounded-full cursor-pointer hover:animate-none hover:bg-[#5832E4] transition-all duration-500 bg-black mt-5 text-white animate-buttonBlinkPurple'>
              <p>SOUND360 스튜디오 구경가기 ▶︎</p>
            </button>
          </Link>
        </div>
      </div>
    </div>
  </div>
</div>
</>;
}
