'use client';
import Image from 'next/image';
import { Skeleton } from '@heroui/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Album({ content, isLoaded }) {
  const router = useRouter();

  const handleClick = () => {
    const currentPage =
      new URLSearchParams(window.location.search).get('page') || '1';
    router.push(`/albums/${content.album_upc}?page=${currentPage}`);
  };

  // 스켈레톤 스타일 명시적 지정
  const skeletonBaseClass = 'animate-pulse bg-gray-700';

  return (
    <>
      <div
        className='lg:p-1 p-3 cursor-pointer h-full w-full'
        onClick={handleClick}
        // href={`/albums/${content.album_upc}`}
      >
        <Skeleton
          className={`rounded-lg mb-1 bg-[#71717a] ${!isLoaded ? skeletonBaseClass : ''}`}
          isLoaded={isLoaded}
        >
          <div
            className='relative w-full h-full rounded-lg mb-1 overflow-hidden shadow-lg bg-gray-800 '
            style={{ aspectRatio: '1 / 1' }}
          >
            <Image
              src={`${content.image_url}`}
              alt={`${content.album_title}`}
              // width={100}
              // height={100}
              fill
              priority
              loading='eager'
              className='object-cover w-full h-full'
            />
            {/* 광택 오버레이 */}
            <div className='absolute inset-0 rounded-lg bg-gradient-to-b from-white/5 to-transparent pointer-events-none' />

            {/* 반사광 강조 */}
            <div className='absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 pointer-events-none blur-[2px]' />

            {/* 테두리 빛 강조 */}
            <div className='absolute inset-0 rounded-lg border-[2px] border-white/5 shadow-inner' />
          </div>
        </Skeleton>
        <div className='w-full text-[12px] font-sans text-left'>
          <Skeleton
            className='rounded-lg mb-[2px] bg-[#71717a]'
            isLoaded={isLoaded}
          >
            <div className=' leading-none mb-[2px]  break-words'>
              <p className=' text-ellipsis overflow-hidden line-clamp-2 text-[#f8f8f8] '>
                {content.album_title}
              </p>
            </div>
          </Skeleton>
          <Skeleton
            className={`rounded-lg bg-[#71717a] ${isLoaded ? '' : 'w-2/3'} _h-2/3`}
            isLoaded={isLoaded}
          >
            <p className='text-[#858585]'>{content.artist_name}</p>
          </Skeleton>
        </div>
      </div>
    </>
  );
}
