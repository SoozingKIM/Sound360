'use client';

import sendEmail from '@/lib/email';
import { useState } from 'react';
import { useFormState } from 'react-dom';
import FormInputBox from './formInputBox';
import { RadioGroup, Radio } from '@heroui/radio';
import { Tooltip } from '@heroui/tooltip';
import { IoIosInformationCircle } from 'react-icons/io';

export default function ContactForm() {
  // const [actionState, formAction] = useFormState(sendEmail, null);
  const consoleForm = () => {
    console.log(formAction);
  };
  const [actionState, formAction] = useFormState(consoleForm, null);
  const [name, setName] = useState(''); // name 값을 추적
  const isTextareaDisabled = !name.trim(); // name이 비어 있으면 비활성화
  const [selectedPath, setSelectedPath] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); // 폼의 기본 제출 동작을 막음
    const formData = new FormData(event.target);
    formData.append('path', selectedPath); // 선택된 RadioGroup 값을 추가
    const formValues = Object.fromEntries(formData.entries());
    console.log(formValues); // 폼 데이터를 콘솔에 출력
  };

  return (
    <>
      <div className='relative flex justify-center items-center w-full h-full'>
        <div className='absolute left-[50%] top-[50%] w-[85vw] h-[90vh] transform -translate-y-[85%] -translate-x-1/2 _-rotate-45 bg-[radial-gradient(closest-corner,_#e6b7fe_20%,_#5049c2_40%,_rgba(58,55,255,0)_50%)] blur-[50px] _rounded-full'></div>
        <div className='absolute flex w-full _left-[50%] top-12 _-translate-y-[10%] justify-center text-6xl z-20 font-polysansNeutral'>
          <h1>Contact Letter</h1>
        </div>
        <div className='flex justify-center items-center w-full max-w-[800px]  _ㄴbg-[#899fff1a] bg-[#11111115]  backdrop-blur-4xl  rounded-3xl p-5 z-20 border-1 border-neutral-100 border-opacity-60 '>
          <form
            action={formAction}
            onSubmit={handleSubmit}
            className='w-full h-full flex flex-col justify-center items-center px-16 py-10 bg-[#090909e9] text-[#f8f8f8] rounded-3xl '
          >
            {/* {actionState?.message ?? (
            <h1 className='text-5xl text-[#ffffff] mb-5'>Contact Letter</h1>
          )} */}
            <div className='flex flex-col w-full _max-w-[1780px] justify-center gap-4 _bg-slate-600 _px-14 pt-10'>
              {/* Name 입력 필드 */}
              <FormInputBox
                type='text'
                name='name'
                text='Artist Name *'
                justifyCenter
              />
              <div className='grid grid-cols-2 gap-5 w-full'>
                <div className='flex flex-col gap-5 w-full'>
                  <FormInputBox
                    type='number'
                    name='phone'
                    text='Phone *'
                    className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
                    justifyCenter
                  />
                  <FormInputBox
                    type='text'
                    name='sns'
                    text='SNS *'
                    justifyCenter
                  />
                  <div className='flex flex-col gap-2 items-center pointer-events-auto h-full w-full'>
                    <label
                      htmlFor='text'
                      className={`text-xl ${isTextareaDisabled ? 'text-zinc-600' : ''}`}
                    >
                      PR
                    </label>
                    <textarea
                      id='text'
                      name='text'
                      placeholder={
                        name
                          ? `아티스트 ${name}님에 대한 소개를 해주세요!`
                          : '아티스트 정보를 먼저 입력해주세요.'
                      }
                      disabled={isTextareaDisabled}
                      className={`text-[#c0c0c0] w-96 bg-[#31313171] border-1 p-3 ${
                        isTextareaDisabled
                          ? 'opacity-50 cursor-not-allowed'
                          : ''
                      } h-full w-full resize-none overflow-auto `}
                      tabIndex={0}
                    />
                  </div>
                </div>
                <div className='flex flex-col gap-5'>
                  <FormInputBox
                    type='email'
                    name='email'
                    text='Email *'
                    justifyCenter
                  />
                  <div className='relative'>
                    <div className='absolute top-[40%] right-5 z-[60]'>
                      <Tooltip
                        showArrow
                        content={`http:// 혹은 https://를 포함하는 url 형식.`}
                        color='default'
                        className='text-black'
                      >
                        <button>
                          <IoIosInformationCircle />
                        </button>
                      </Tooltip>
                    </div>
                    <FormInputBox
                      type='url'
                      name='music'
                      text='Music URL *'
                      justifyCenter
                    />
                  </div>

                  <div className='w-full h-full _bg-white'>
                    <RadioGroup
                      label='Select your favorite city'
                      size='sm'
                      name='path'
                      onChange={(e) => setSelectedPath(e.target.value)}
                    >
                      <Radio value='buenos-aires'>포털 검색</Radio>
                      <Radio value='sydney'>지인 추천</Radio>
                      <Radio value='san-francisco'>
                        돌비 애트모스 무료 제작
                      </Radio>
                      <Radio value='london'>프로모션</Radio>
                      <Radio value='tokyo'>이전 이용 시 만족</Radio>
                      <Radio value='etc'>기타</Radio>
                    </RadioGroup>
                  </div>
                </div>
                <div></div>
              </div>
              <div className='flex justify-center items-center w-full h-full _bg-slate-500'>
                <div className='relative group'>
                  {/* 그라디언트 블러 효과 */}
                  <div className='absolute -inset-0.5 bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA] rounded-full blur-md opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100'></div>

                  {/* 버튼 */}
                  <button
                    type='submit'
                    className='relative flex justify-center items-center w-[93px] h-[43px] rounded-full _bg-[#f2f2f2] transition-all duration-500 ease-in-out overflow-hidden '
                  >
                    {/* 내부 그라디언트 배경 */}
                    <div className='absolute inset-0 bg-gradient-to-r from-[#FF73E6] via-[#0074FD] to-[#00E8EA] _opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>

                    {/* 콘텐츠 */}
                    <div className='relative z-10 flex flex-col justify-center items-center w-[90px] h-[40px] bg-[#303030]  rounded-full text-[#f2f2f2] text-center text-[16px]'>
                      <span>전송</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

// 'use client';

// import sendEmail from '@/lib/email';
// import { useFormState } from 'react-dom';
// import FormInputBox from './formInputBox';

// export default function ContactForm() {
//   const [actionState, formAction] = useFormState(sendEmail, null);

//   return (
//     <div className='_flex _w-full max-w-[1600px] _bg-slate-200'>
//       <form action={formAction}>
//         {actionState?.message ?? `문의하세요`}
//         <div className='flex flex-col w-full _max-w-[3000px] justify-center gap-4 _bg-slate-600 px-8'>
//           <FormInputBox
//             type='text'
//             name='name'
//             text='Artist Name *'
//             justifyCenter
//           />
//           <div className='grid grid-cols-2 gap-5'>
//             <div className='flex flex-col gap-8'>
//               <FormInputBox
//                 type='text'
//                 name='phone'
//                 text='Phone *'
//                 justifyCenter
//               />
//               <FormInputBox
//                 type='email'
//                 name='email'
//                 text='Email *'
//                 justifyCenter
//               />
//               <FormInputBox type='text' name='sns' text='SNS *' justifyCenter />
//               <FormInputBox
//                 type='text'
//                 name='music'
//                 text='Music URL *'
//                 justifyCenter
//               />
//             </div>
//             <div className='flex flex-col'>
//               <label htmlFor='text'>본인 소개</label>
//               <textarea
//                 // placeholder={`아티스트 ${}`}
//                 id='text'
//                 name='text'
//                 className='text-[#c0c0c0] w-96 bg-[#31313171] border-1 p-3'
//               />
//             </div>
//           </div>
//         </div>
//         <button type='submit'>전송</button>
//       </form>
//     </div>
//   );
// }
