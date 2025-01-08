'use client';

import React, { SVGProps } from 'react';
import {
  cn,
  Pagination,
  PaginationItemType,
  PaginationItemRenderProps,
} from '@nextui-org/react';
import { usePagination } from '@/hooks/usePagination';

type IconSvgProps = SVGProps<SVGSVGElement>;

export const ChevronIcon = (props: IconSvgProps) => {
  return (
    <svg
      aria-hidden='true'
      fill='none'
      focusable='false'
      height='1em'
      role='presentation'
      viewBox='0 0 24 24'
      width='1em'
      {...props}
    >
      <path
        d='M15.5 19l-7-7 7-7'
        stroke='currentColor'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='1.5'
      />
    </svg>
  );
};

export default function PageBtn({ pageSize }) {
  const { page, setPage } = usePagination();

  const renderItem = ({
    ref,
    key,
    value,
    isActive,
    onNext,
    onPrevious,
    setPage,
    className,
  }: PaginationItemRenderProps) => {
    if (value === PaginationItemType.NEXT) {
      return (
        <button
          key={key}
          className={cn(className, 'bg-default-200/50 min-w-8 w-8 h-8')}
          onClick={onNext}
        >
          <ChevronIcon className='rotate-180' />
        </button>
      );
    }

    if (value === PaginationItemType.PREV) {
      return (
        <button
          key={key}
          className={cn(className, 'bg-default-200/50 min-w-8 w-8 h-8')}
          onClick={onPrevious}
        >
          <ChevronIcon />
        </button>
      );
    }

    if (value === PaginationItemType.DOTS) {
      return (
        <button
          key={key}
          className={cn(
            className,
            `${isActive ? 'text-white' : 'text-gray-500'}`
          )}
        >
          ...
        </button>
      );
    }

    // cursor is the default item
    return (
      <button
        key={key}
        ref={ref}
        className={cn(
          className,
          isActive &&
            'bg-gradient-to-r from-[#ADFF3E] via-[#F8E715] to-[#FF73E6]'
        )}
        onClick={() => setPage(value)}
      >
        <div className={cn(className, 'bg-black min-w-8 w-8 h-8')}>
          <p className={`${isActive ? 'text-white' : 'text-gray-500'}`}>
            {value}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className='flex flex-col items-center space-y-4'>
      <Pagination
        disableCursorAnimation
        showControls
        className='gap-2'
        initialPage={1}
        radius='full'
        renderItem={renderItem}
        total={pageSize}
        variant='light'
        onChange={setPage}
        page={page}
      />
    </div>
  );
}
