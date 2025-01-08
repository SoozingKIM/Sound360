'use client';

import { useState } from 'react';

import AccordianList from './accordianList';
import Button from './faqCategoryBtn';

const category = [
  { id: 1, name: '발매' },
  { id: 2, name: '정산' },
  { id: 3, name: '마케팅/프로모션' },
  { id: 4, name: '돌비 애트모스 제작 지원' },
  { id: 5, name: '추천인 제도' },
  { id: 6, name: '기타' },
];

export default function Faq() {
  const [isSelected, setIsSelected] = useState(1);
  const onSelected = (id) => {
    setIsSelected(id);
  };
  return (
    <>
      {/* <section> */}
      <div className='flex flex-col justify-center items-center _bg-red-300'>
        <div className='flex flex-col items-center _bg-green-200 '>
          <h1 className='text-[48px] mb-16  _bg-gray-500'>
            자주 물어보는 질문
          </h1>
          <ul className='flex gap-[16px] mb-12'>
            {category.map((category) => (
              <Button
                id={category.id}
                name={category.name}
                onClick={() => onSelected(category.id)}
                color={
                  isSelected === category.id
                    ? 'bg-[#7cf5f1] text-black '
                    : 'bg-[#000000]'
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
