import Image from 'next/image';

export default function HomePromotionCard({
  name,
  className,
  src,
  imgStyle = '',
}) {
  return (
    <>
      <div className={`h-auto w-full border-1 rounded-xl ${className}`}>
        <h3 className='flex justify-center items-center sm:text-[22px] text-[17px] leading-none 2sm:h-2/5 h-1/4 rounded-t-xl bg-slate-50 text-black'>
          {name}
        </h3>
        <div className='relative flex justify-center items-end  2sm:h-3/5 h-3/4 w-full _bg-fuchsia-500 '>
          <Image
            src={src}
            alt={name}
            // width={100}
            // height={100}
            fill
            className='rounded-b-xl'
            style={{ objectFit: 'cover', objectPosition: imgStyle }}
          />
        </div>
      </div>
    </>
  );
}
