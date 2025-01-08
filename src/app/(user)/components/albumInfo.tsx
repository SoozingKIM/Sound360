// export interface album {

import Image from 'next/image';

// }

export default function Album({ content }) {
  return (
    <>
      <div className=' _bg-stone-500 p-1 '>
        <div
          className='relative w-full _h-full rounded-lg mb-1 overflow-hidden shadow-lg bg-gray-800 '
          style={{ aspectRatio: '1 / 1' }}
        >
          <Image
            src={content.thumbnailUrl}
            alt=' 이미지'
            width={100}
            height={100}
            className='object-cover w-full h-full'
          />
          {/* 광택 오버레이 */}
          <div className='absolute inset-0 rounded-lg bg-gradient-to-b from-white/5 to-transparent pointer-events-none' />

          {/* 반사광 강조 */}
          <div className='absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-30 pointer-events-none blur-[2px]' />

          {/* 테두리 빛 강조 */}
          <div className='absolute inset-0 rounded-lg border-[2px] border-white/5 shadow-inner' />
        </div>

        <div className='w-full _h-full bg-slate-400 text-[14px]'>
          <div className=' leading-none mb-[2px] bg-slate-300 text-left break-words '>
            <p className=' text-ellipsis  overflow-hidden line-clamp-2  '>
              {content.title}
            </p>
          </div>
          <p className='bg-slate-300'>{content.id}</p>
        </div>
      </div>
    </>
  );
}
