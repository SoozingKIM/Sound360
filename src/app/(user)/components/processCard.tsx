import { IoIosArrowRoundForward } from 'react-icons/io';

const hoverEvent = `group-hover:delay-[210ms] group-hover:translate-x-0 group-hover:translate-y-2 group-hover:opacity-100 group-hover:transition-all group-hover:duration-400 group-hover:ease-out`;
export default function ProcessCard({ step, title, description }) {
  return (
    <div className='relative text-black flex flex-col justify-between bg-[rgb(201,207,236)] rounded-3xl transition-all duration-500 ease-in-out p-4 sm:h-[240px] h-[120px] group hover:flex-[2.5] flex-[1] _shadow-lg shadow-card-inset'>
      <div className='flex flex-row items-center justify-between w-full'>
        <div className='flex text-sm'>
          <p>step. {step}</p>
        </div>
        <div className='flex justify-center items-center h-12 w-12 bg-[#ffffff07] backdrop-blur-[12.6] border-[1px] border-[#ffffff06] rounded-full origin-center -rotate-45 transition-transform duration-500 group-hover:rotate-0'>
          <IoIosArrowRoundForward className='w-6 h-6' />
        </div>
      </div>
      <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm text-center whitespace-nowrap group-hover:left-[16px] group-hover:translate-x-0 transition-all duration-500'>
        <p>{title}</p>
      </div>
      <div className='m-0 pb-5 text-sm'>
        {description.map((item, index) => (
          <div
            className={`opacity-0 -translate-x-10 ${hoverEvent}  m-0 p-0 `}
            key={index}
          >
            <p
            // key={index}
            // className={`opacity-0 -translate-x-10 ${hoverEvent} m-0 p-0`}
            >
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// export default function ProcessCard({ step, title, description }) {
//   return (
//     <div className='relative text-black flex flex-col justify-between bg-[rgb(201,207,236)] rounded-3xl flex-[1_1_30%] transition-all duration-500 ease-in-out p-[16px] h-[240px] group hover:flex-[2.5_1_30%] w-full shadow-lg'>
//       <div className='flex flex-row items-center justify-between w-full'>
//         <div className='flex text-[14px]'>
//           <p>step. {step}</p>
//         </div>
//         <div className='flex justify-center items-center h-[45px] w-[45px] bg-[#ffffff07] backdrop-blur-[12.6] border-[1px] border-[#ffffff06] rounded-full origin-center -rotate-45 transition-transform duration-500 group-hover:rotate-0'>
//           <IoIosArrowRoundForward className='w-[25px] h-[30px]' />
//         </div>
//       </div>
//       <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[14px] text-center whitespace-nowrap group-hover:left-[16px] group-hover:translate-x-0 transition-all duration-400 ease-in-out'>
//         <p>{title}</p>
//       </div>
//       <div className='m-0 pb-5 text-[14px]'>
//         {description.map((e, i) => (
//           <p
//             key={i}
//             className={`opacity-0 -translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 group-hover:transition-all group-hover:duration-400 delay-[${80 + 30 * i}ms] m-0 p-0`}
//           >
//             {e}
//           </p>
//         ))}
//       </div>
//     </div>
//   );
// }
// export default function ProcessCard({ step, title, description }) {
//   return (
//     <div className='relative text-black flex flex-col justify-between bg-[rgb(201,207,236)] rounded-3xl flex-[1] transition-[flex] duration-400 ease-in-out p-[16px] h-[240px] group hover:flex-[2.5] w-full shadow-card-inset 2lg:basis-0 basis-1/'>
//       <div className='flex flex-row items-center justify-between w-full '>
//         <div className='flex text-[14px]'>
//           <p>step. {step}</p>
//         </div>
//         <div className='flex justify-center items-center h-[45px] w-[45px] bg-[#ffffff07] backdrop-blur-[12.6] border-[1px] border-[#ffffff06] rounded-full origin-center -rotate-45 transition-transform duration-500 group-hover:rotate-0'>
//           <IoIosArrowRoundForward className='w-[25px] h-[30px]' />
//         </div>
//       </div>
//       <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[14px] text-center whitespace-nowrap group-hover:left-[16px] group-hover:translate-x-0 transition-all duration-400 ease-in-out'>
//         <p>{title}</p>
//       </div>
//       <div className='m-0 pb-5 text-[14px]'>
//         {description.map((e, i) => (
//           <p
//             key={i}
//             className={`opacity-0 -translate-x-10 ${hoverEvent} delay-[${80 + 30 * i}ms] m-0 p-0`}
//           >
//             {e}
//           </p>
//         ))}
//       </div>
//     </div>
//   );
// }
