import Accordian from './accordian';
import { getFaqData } from '@/lib/faq';

export default function AccordianList({ category, lang }) {
  const dataList =
    category === 0
      ? Object.values(getFaqData(lang)).flat() // 모든 배열을 하나로 합침
      : getFaqData(lang)[category] || []; // 해당 category가 없으면 빈 배열 반환

  return (
    <ul className='flex flex-col h-full'>
      {dataList.map((data) => (
        <Accordian
          key={data.id}
          id={data.id}
          question={data.question}
          answer={data.answer}
        />
      ))}
    </ul>
  );
}
