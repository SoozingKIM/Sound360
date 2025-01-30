'use client';

import { useState } from 'react';

import AccordianList from './accordianList';
import Button from './faqCategoryBtn';

const category = [
  { id: 0, name: '전체' },
  { id: 1, name: '발매' },
  { id: 2, name: '정산' },
  { id: 3, name: '마케팅/프로모션' },
  { id: 4, name: '돌비 애트모스 제작 지원' },
  { id: 5, name: '추천인 제도' },
  { id: 6, name: '기타' },
];

export default function Faq() {
  const [isSelected, setIsSelected] = useState(1);
  const onSelected = (id) => {
    setIsSelected(id);
  };
  return (
    <>
      {/* <section> */}
      <div className='flex flex-col justify-center items-center _bg-red-300 w-full'>
        <div className='flex flex-col items-center _bg-green-200 w-full'>
          <h1 className='text-[60px] mb-14  _bg-gray-500'>
            자주 물어보는 질문
          </h1>
          <ul className='flex flex-wrap justify-center gap-[16px] mb-12'>
            {category.map((category) => (
              <Button
                id={category.id}
                name={category.name}
                onClick={() => onSelected(category.id)}
                color={
                  isSelected === category.id
                    ? 'bg-[#7cf5f1] text-black '
                    : 'bg-[#000000] opacity-60 hover:opacity-100'
                }
              />
            ))}
          </ul>
          <AccordianList category={isSelected} />
        </div>
      </div>
      {/* </section> */}
    </>
  );
}
