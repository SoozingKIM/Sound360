'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import AccordianList from './accordianList';
import Button from './faqCategoryBtn';

export default function Faq() {
  const t = useTranslations('Faq');
  const [isSelected, setIsSelected] = useState(1);

  const category = [
    // { id: 0, name: t('category.0') },
    { id: 1, name: t('category.1') },
    { id: 2, name: t('category.2') },
    { id: 3, name: t('category.3') },
    { id: 4, name: t('category.4') },
    { id: 5, name: t('category.5') },
    { id: 6, name: t('category.6') },
  ];

  const onSelected = (id) => {
    setIsSelected(id);
  };
  return (
    <>
      <div className='flex flex-col justify-center items-center w-screen h-full'>
        <div className='flex flex-col items-center _bg-green-200 w-full'>
          <h1 className='lg:text-[60px] md:text-[48px] text-[36px] mb-10  _bg-gray-500'>
            {t('title')}
          </h1>
          <ul className='flex flex-wrap justify-center gap-[16px] mb-12'>
            {category.map((category) => (
              <Button
                key={category.id}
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
          <AccordianList category={isSelected} lang={t} />
        </div>
      </div>
    </>
  );
}
