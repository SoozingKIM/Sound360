'use client';

import { useTranslations } from 'next-intl';
import { addToast } from '@heroui/toast';
import { Button } from '@heroui/react';

interface CustomToastComponentProps {
  name: string;
  onClick: () => void | null;
  title: string;
  description: string;
}

const CustomToastComponent = ({
  name,
  onClick,
  title,
  description,
}: CustomToastComponentProps) => {
  return (
    <Button
      // variant='flat'
      className='px-8 py-6 border-1 rounded-full cursor-pointer text-content hover:animate-none hover:bg-[#ADFF3E] hover:text-black transition-all duration-500 animate-buttonBlinkGreen'
      onPress={() => {
        onClick();
        addToast({
          hideIcon: true,
          title,
          description,
          classNames: {
            base: 'bg-black',
            closeButton:
              'opacity-100 absolute right-4 top-1/2 -translate-y-1/2',
          },
          closeIcon: (
            <svg
              fill='none'
              height='32'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 24 24'
              width='32'
            >
              <path d='M18 6 6 18' />
              <path d='m6 6 12 12' />
            </svg>
          ),
        });
      }}
    >
      {name}
    </Button>
  );
};

export default function EmailCopyBtn() {
  const t = useTranslations('Home');
  const handleCopy = () => {
    const textToCopy = 'support@audioguyrecords.com';
    navigator.clipboard.writeText(textToCopy);
  };
  return (
    <>
      <CustomToastComponent
        onClick={handleCopy}
        name={`${t('Content3_btn')} 📋`}
        title={t('Content3_btn_copy')}
        description={t('Content3_btn_copy_desc')}
      ></CustomToastComponent>
    </>
  );
}
