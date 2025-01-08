'use client';

import { useState, useRef } from 'react';
import { SlArrowDown } from 'react-icons/sl';

export default function Accordian({ id, question, answer }) {
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const contentRef = useRef(null);
  const toggle = () => {
    setIsOpened(!isOpened);
  };
  return (
    <>
      <li key={id} className={`list-none w-[990px] bg-slate-200`}>
        <h3 className='text-[24px] items-center pb-2 '>
          <button
            className='flex w-full justify-between items-center py-5 bg-slate-300'
            onClick={toggle}
          >
            <span>{question}</span>
            <span>
              <SlArrowDown color='white' />
            </span>
          </button>
        </h3>
        <div
          ref={contentRef}
          style={{
            maxHeight: isOpened
              ? `${contentRef.current?.scrollHeight}px`
              : '0px',
          }}
          className={`border-b-2 border-black overflow-hidden transition-[max-height] duration-500 h-full`}
        >
          <p className='mb-10'>{answer}</p>
        </div>
      </li>
      {/* <div className='_h-full flex justify-center items-center '>
        <div className='list '>
          <div
            className={`w-[800px] _p-5 border border-yellow-800 bg-amber-300 group ${isOpened ? 'is-active' : ''} border-b-2 border-b-black`}
            onClick={toggle}
          >
            <div className='flex items-center '>
              <div className='w-full group-[.is-active]:font-bold my-5 '>
                <span>돌비 애트모스란 무엇인가요?</span>
              </div>
              <div className='text-xl group-[.is-active]:-rotate-[180deg] _duration-300'>
                <SlArrowDown color='white' />
              </div>
            </div>
            <div className='overflow-hidden max-h-0 group-[.is-active]:max-h-[100px] duration-500'>
              <p>
                돌비 애트모스(Dolby Atmos)는 돌비 연구소가 개발한 객체기반 3D
                서라운드 사운드 기술이다. 2012년 영화 《메리다와 마법의 숲》에서
                처음으로 선보였다.돌비 애트모스(Dolby Atmos)는 돌비 연구소가
                개발한 객체기반 3D 서라운드 사운드 기술이다. 2012년 영화
                《메리다와 마법의 숲》에서 처음으로 선보였다.돌비 애트모스(Dolby
                Atmos)는 돌비 연구소가 개발한 객체기반 3D 서라운드 사운드
                기술이다. 2012년 영화 《메리다와 마법의 숲》에서 처음으로
                선보였다.
              </p>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
}
