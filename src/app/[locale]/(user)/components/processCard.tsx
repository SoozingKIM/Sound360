import { IoIosArrowRoundForward } from 'react-icons/io';
import { useTranslations } from 'next-intl';

const hoverEvent = `group-hover:delay-[210ms] group-hover:translate-x-0 group-hover:translate-y-2 group-hover:opacity-100 group-hover:transition-all group-hover:duration-400 group-hover:ease-out`;
export default function ProcessCard({ step, title, description, color }) {
  const t = useTranslations('Contact');
  const bodyFontClass =
  t('lang') === 'jp' ? 'font-noto_sans_jp' : 'font-dm_mono';
  const titleFontClass =
  t('lang') === 'jp' ? '2xl:text-[18px] xl:text-[17px] 2lg:text-[15px] 2md:text-[20px] text-[20px]' : '';

  return (
    <div
      className={`relative text-black text-[13px] flex flex-col justify-between ${color} rounded-3xl transition-all duration-500 ease-in-out p-4 sm:h-[240px] h-[170px] group hover:flex-[2.5] flex-[1] shadow-card-inset ${bodyFontClass} cursor-default`}
    >
      <div className='flex flex-row items-center justify-between w-full'>
        <div className='flex'>
          <p>step. {step}</p>
        </div>
        <div
          className={`flex justify-center items-center h-12 w-12 ${color === 'bg-purple' ? 'bg-[#ffffff06]' : 'bg-[#c4c4c422]'} backdrop-blur-[12.6] border-[1px] border-[#ffffff09] rounded-full origin-center -rotate-45 transition-transform duration-500 group-hover:rotate-0`}
        >
          <IoIosArrowRoundForward className='w-6 h-6' />
        </div>
      </div>
      <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap group-hover:left-[16px] group-hover:translate-x-0 transition-all duration-500 ${titleFontClass} font-bold`}>
        <p>{title}</p>
      </div>
      <div className='m-0 pb-5'>
        {description.map((item, index) => (
          <div
            className={`opacity-0 -translate-x-10 ${hoverEvent} m-0 p-0 ${t('lang') === 'jp' ? 'font-noto_sans_jp font-thin font-bold' : 'font-light'}`}
            key={index}
          >
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
