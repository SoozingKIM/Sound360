import { FaTelegramPlane } from 'react-icons/fa';
import { MdLocationPin } from 'react-icons/md';
import { BsFillTelephoneFill } from 'react-icons/bs';

export default function CompanyInfo() {
  return (
    <>
      <div className='grid sm:grid-cols-3  grid-cols-1 w-[1280px] gap-[0px] 2lg:gap-[30px] 2md:gap-[15px] _bg-slate-500 last:border-r-0 2md:text-[14px] text-[12px] text-black'>
        <div className='h-[140px] _w-1/3 bg-slate-200 2md:rounded-lg rounded-none border-white 2md:border-none sm:border-b-0 sm:border-r-1 border-b-1 flex flex-col justify-center items-center gap-3'>
          <div>
            <FaTelegramPlane />
          </div>
          <div>audioguy.sound360@gmail.com</div>
          {/* <div></div> */}
        </div>
        <div className='h-[140px] _w-1/3 bg-slate-200 2md:rounded-lg rounded-none border-white 2md:border-none sm:border-b-0 sm:border-r-1 border-b-1 flex flex-col justify-center items-center gap-3 text-center'>
          <div>
            <MdLocationPin />
          </div>
          <div>
            서울시 종로구 율곡로 6 트윈트리타워
            <br />
            A동 16F - L
          </div>
        </div>
        <div className='h-[140px] _w-1/3 bg-slate-200 2md:rounded-lg rounded-none border-white 2md:border-none sm:border-b-0 sm:border-r-1 flex flex-col justify-center items-center gap-3 text-center'>
          <BsFillTelephoneFill />
          <div>
            <p>+82 02 734 3348</p>
          </div>
        </div>
      </div>
    </>
  );
}
