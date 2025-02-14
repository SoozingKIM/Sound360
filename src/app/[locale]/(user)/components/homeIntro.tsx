export default function HomeIntro() {
  return (
    <>
    <div className='w-screen h-full relative'>

    <div className='absolute h-screen w-screen bg-red-500 _bg-fixed top-0 left-0  bg-no-repeat opacity-80 bg-fixed bg-[url("/image/bg-vinyl.jpg")] bg-cover bg-center'></div>
    <div className='w-screen h-screen _bg-red-500 snap-y snap-mandatory overflow-y-scroll'>

    <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 text-center text-[48px] font-bold snap-center snap-always shrink-0'>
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
    <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 text-center text-[48px] font-bold snap-center snap-always shrink-0'>
      <p>
        SOUND360은
        <br />
        공간음향의 혁신을 통해 음악의 몰입감을 극대화하고,
        <br />전 세계 음악 팬들에게 새로운 경험을 제공합니다.
      </p>
    </div>
    <div className='relative flex justify-center items-center w-screen h-screen _bg-amber-600 text-center text-[48px] font-bold snap-center snap-always shrink-0'>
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
    </div>
    </>
  )
}