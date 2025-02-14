'use client';

import sendEmail from '@/lib/email';
import { useState } from 'react';
import { useFormState } from 'react-dom';
import FormInputBox from './formInputBox';
import { RadioGroup, Radio } from '@heroui/radio';
import { Tooltip } from '@heroui/tooltip';
import { IoIosInformationCircle } from 'react-icons/io';
import { useTranslations } from 'next-intl';

interface FormState {
  message?: string;
}

export default function ContactForm() {
  const t = useTranslations('Contact');

  const [actionState, formAction] = useFormState<FormState, FormData>(
    sendEmail,
    { message: '' }
  );
  const [name, setName] = useState(''); // name 값을 추적
  const isTextareaDisabled = !name.trim(); // name이 비어 있으면 비활성화
  const [selectedPath, setSelectedPath] = useState('');

  // const handleSubmit = async (event) => {
  //   event.preventDefault(); // 폼의 기본 제출 동작을 막음
  //   const formData = new FormData(event.target);
  //   formData.append('path', selectedPath); // 선택된 RadioGroup 값을 추가
  //   const formValues = Object.fromEntries(formData.entries());

  //   console.log(formValues); // 폼 데이터를 콘솔에 출력
  //   try {
  //     await formAction(formData);
  //   } catch (error) {
  //     console.error('이메일 전송 중 오류:', error);
  //   }
  // };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.append('path', selectedPath);

    try {
      await formAction(formData);
    } catch (error) {
      console.error('이메일 전송 중 오류:', error);
    }
  };

  return (
    <>
      <div className='relative flex justify-center items-center w-full h-full font-founders_grotesk font-light'>
        <div className='absolute left-[50%] 2sm:top-[50%] w-[90vw] h-[90vh] transform 2sm:-translate-y-[83%] top-0 -translate-y-[43%] -translate-x-1/2 bg-[radial-gradient(closest-corner,_#e6b7fe_20%,_#5049c2_40%,_rgba(58,55,255,0)_50%)] blur-[50px]'></div>
        <div className='absolute flex flex-col justify-end items-center w-full 2sm:top-12 top-0 2sm:translate-y-0 -translate-y-[200%] z-30'>
          <h1 className='2sm:text-6xl text-4xl font-polysans_neutral mb-10 '>
            Contact Letter
          </h1>
          <div className='flex justify-center items-center w-full max-w-[800px] bg-[#11111115]  backdrop-blur-4xl  rounded-3xl p-5 z-20 border-1 border-neutral-100 border-opacity-60 '>
            <form
              action={formAction}
              onSubmit={handleSubmit}
              className='w-full h-full flex flex-col justify-center items-center px-16 py-10 bg-[#171717] text-[#f8f8f8] rounded-3xl '
            >
              {actionState?.message}
              <div className='flex flex-col w-full justify-center gap-4 pt-10'>
                <div className='grid grid-cols-1 2sm:grid-cols-2 gap-x-8 gap-y-4 w-full'>
                  <div className='2sm:col-span-2'>
                    <FormInputBox
                      type='text'
                      name='name'
                      text='Artist Name *'
                      onChange={(e) => setName(e.target.value)}
                      justifyCenter
                    />
                  </div>
                  <FormInputBox
                    type='number'
                    name='phone'
                    text='Phone *'
                    className='[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
                    justifyCenter
                  />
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
                        content={t('form.tooltip')}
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

                  <FormInputBox
                    type='text'
                    name='sns'
                    text='SNS *'
                    justifyCenter
                  />

                  <div className='grid grid-rows-[auto_1fr] gap-2 items-center w-full '>
                    <label
                      htmlFor='text'
                      className={`md:text-xl text-md ${isTextareaDisabled ? 'text-zinc-600' : ''} text-center `}
                    >
                      PR
                    </label>
                    <textarea
                      id='pr'
                      name='text'
                      placeholder={
                        name
                          ? t('form.prPlaceholder', { name })
                          : t('form.prMsg')
                      }
                      disabled={isTextareaDisabled}
                      className={`text-[#c0c0c0] bg-[#31313171] border-1 p-3 ${
                        isTextareaDisabled
                          ? 'opacity-50 cursor-not-allowed'
                          : ''
                      } h-full w-full resize-none overflow-auto`}
                      tabIndex={0}
                    />
                  </div>
                  <RadioGroup
                    label={t('form.pathQuestion')}
                    size='sm'
                    name='path'
                    onChange={(e) => setSelectedPath(e.target.value)}
                    className='self-start text-sm'
                  >
                    <Radio value='포털 검색'>
                      <p className='pt-[6px]'>{t('form.pathOption.1')}</p>
                    </Radio>
                    <Radio value='지인 추천'>
                      <p className='pt-[6px]'>{t('form.pathOption.2')}</p>
                    </Radio>
                    <Radio value='돌비 애트모스 무료 제작'>
                      <p className='pt-[6px]'>{t('form.pathOption.3')}</p>
                    </Radio>
                    <Radio value='프로모션'>{t('form.pathOption.4')}</Radio>
                    <Radio value='이전 이용 시 만족'>
                      {t('form.pathOption.5')}
                    </Radio>
                    <Radio value='기타'>{t('form.pathOption.6')}</Radio>
                  </RadioGroup>
                </div>
                <div className='flex justify-center items-center w-full h-full _bg-slate-500 mt-5'>
                  <div className='relative group'>
                    <div className='absolute -inset-0.5 bg-gradient-to-r from-pink via-blue to-mint rounded-full blur-md opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100'></div>
                    <button
                      type='submit'
                      className='relative flex justify-center items-center w-[93px] h-[43px] rounded-full transition-all duration-500 ease-in-out overflow-hidden '
                    >
                      <div className='absolute inset-0 bg-gradient-to-r from-pink via-blue to-mint group-hover:opacity-100 transition-opacity duration-500'></div>
                      <div className='relative z-10 flex flex-col justify-center items-center w-[90px] h-[40px] bg-[#222222] rounded-full text-[#f2f2f2] text-center text-[16px]'>
                        <p className='leading-none align-middle pt-[6px]'>
                          {t('form.btn')}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
