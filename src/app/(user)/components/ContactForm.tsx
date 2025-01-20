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
    <div className='_flex _w-full max-w-[1600px] _bg-slate-200'>
      <form action={formAction} onSubmit={handleSubmit}>
        {actionState?.message ?? `문의하세요`}
        <div className='flex flex-col w-full _max-w-[3000px] justify-center gap-4 _bg-slate-600 px-8'>
          {/* Name 입력 필드 */}
          <FormInputBox
            type='text'
            name='name'
            text='Artist Name *'
            justifyCenter
            // onChange={(e) => setName(e.target.value)} // name 값 업데이트
          />
          <div className='grid grid-cols-2 gap-5'>
            <div className='flex flex-col gap-8'>
              <FormInputBox
                type='number'
                name='phone'
                text='Phone *'
                className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
                justifyCenter
              />
              <FormInputBox type='text' name='sns' text='SNS *' justifyCenter />
              <div className='flex flex-col gap-2 items-center pointer-events-auto'>
                <label
                  htmlFor='text'
                  className={`text-md ${isTextareaDisabled ? 'text-zinc-600' : ''}`}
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
                  } // name 값을 placeholder로 표시
                  disabled={isTextareaDisabled} // name이 비어 있으면 비활성화
                  className={`text-[#c0c0c0] w-96 bg-[#31313171] border-1 p-3 ${
                    isTextareaDisabled ? 'opacity-50 cursor-not-allowed' : ''
                  } h-full resize-none overflow-auto`}
                  // onWheel={(e) => {
                  //   e.stopPropagation;
                  // }}
                  tabIndex={0}
                />
              </div>
            </div>
            <div className='flex flex-col gap-8'>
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
                  // className='z'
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
                  <Radio value='san-francisco'>돌비 애트모스 무료 제작</Radio>
                  <Radio value='london'>프로모션</Radio>
                  <Radio value='tokyo'>이전 이용 시 만족</Radio>
                  <Radio value='etc'>기타</Radio>
                </RadioGroup>
              </div>
            </div>
            <div></div>
          </div>
        </div>
        <button type='submit'>전송</button>
      </form>
    </div>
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
