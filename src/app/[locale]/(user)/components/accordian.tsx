'use client';

import { useState, useRef } from 'react';
import { SlArrowDown } from 'react-icons/sl';

export default function Accordian({ id, question, answer }) {
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const toggle = () => {
    setIsOpened(!isOpened);
  };
  return (
    <>
      <li
        key={id}
        className={`flex flex-col list-none max-w-[990px] w-[80vw]h-full _bg-slate-200`}
      >
        <h3 className='lg:text-[22px] md:text-[20px] text-[17px] items-center pb-2 '>
          <button
            className='flex w-full justify-between items-center py-5 _bg-slate-300'
            onClick={toggle}
          >
            <span className='text-left'>{question}</span>
            <span className='ml-6'>
              <SlArrowDown color='#f2f2f2' />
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
          className={`border-b-2 border-[#525252] overflow-hidden transition-[max-height] duration-500 h-full`}
        >
          <p className='mb-10 lg:text-[20px] md:text-[18px] text-[14px]'>
            {answer}
          </p>
        </div>
      </li>
    </>
  );
}
