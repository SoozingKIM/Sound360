'use client';

import { sendEmail } from '@/lib/email';
import { useState, useEffect } from 'react';
import { useFormState } from 'react-dom';
import FormInputBox from './formInputBox';
import { RadioGroup, Radio } from '@heroui/radio';
import { Tooltip } from '@heroui/tooltip';
import { IoIosInformationCircle } from 'react-icons/io';
import { useTranslations } from 'next-intl';
import { addToast } from '@heroui/react';

interface FormState {
  message?: string;
  success?: boolean;
}

export default function ContactForm() {
  const t = useTranslations('Contact');
  const bodyFontClass =
    t('lang') === 'jp' ? 'font-noto_sans_jp' : 'font-noto_sans_kr';
  const radioFontClass =
    t('lang') === 'jp' ? 'text-[13px] text-left' : 'text-md';

  const [actionState, formAction] = useFormState<FormState, FormData>(
    sendEmail,
    { message: '', success: false }
  );
  const [name, setName] = useState(''); // name 값을 추적
  const isTextareaDisabled = !name.trim(); // name이 비어 있으면 비활성화
  const [selectedPath, setSelectedPath] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    formData.append('path', selectedPath);

    try {
      formAction(formData);
    } catch (error) {
      console.log(error);
      alert(t('form.problem'));
    }
  };

  useEffect(() => {
    if (actionState.success) {
      addToast({
        hideIcon: true,
        title: t('form.success'),
        description: t('form.successDescription'),
        timeout: 5000,
        shouldShowTimeoutProgress: true,
        variant: 'bordered',
        color: 'success',
        classNames: {
          base: 'bg-black',
          closeButton: 'opacity-100 absolute right-4 top-1/2 -translate-y-1/2',
        },
        closeIcon: (
          <svg
            fill='none'
            height='32'
            stroke='currentColor'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            viewBox='0 0 24 24'
            width='32'
          >
            <path d='M18 6 6 18' />
            <path d='m6 6 12 12' />
          </svg>
        ),
      });

      setTimeout(() => {
        window.location.reload();
      }, 5000);
    }
  }, [actionState.success, t]);

  const askSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const privacyConsent = document.getElementById(
      'privacy-consent'
    ) as HTMLInputElement;

    if (!privacyConsent.checked) {
      alert(t('form.privacyAlert'));
    } else {
      const isConfirmed = window.confirm(t('form.confirm'));
      if (isConfirmed) {
        handleSubmit(e);
      }
    }
  };


  return (
    <>
      <div
        className={`relative flex justify-center items-center w-screen h-full ${bodyFontClass} font-light _bg-red-300`}
      >
        <div className='absolute left-[50%] 2sm:top-[50%] top-5 2sm:w-[90vw] w-[100vw] 2sm:h-[90vh] h-[50vh] transform 2sm:-translate-y-[83%] -translate-y-[43%] -translate-x-1/2 bg-[radial-gradient(closest-corner,_#e6b7fe_20%,_#5049c2_40%,_rgba(58,55,255,0)_50%)] blur-[50px]'></div>
        <div className='absolute flex flex-col justify-end items-center w-full 2sm:top-12 top-0 translate-y-0 z-30'>
          <h1 className='md:text-5xl 2sm:text-4xl text-3xl font-polysans_neutral mb-10 '>
            Contact Letter
          </h1>
          <div className='flex justify-center items-center lg:max-w-[800px] w-[90vw] bg-[#11111115] backdrop-blur-4xl rounded-3xl p-5 z-20 border-1 border-neutral-100 border-opacity-60 '>
            <form
              onSubmit={(e) => askSubmit(e)}
              className='w-full h-full flex flex-col justify-center items-center sm:px-16 px-6 py-10 bg-[#171717] text-[#f8f8f8] rounded-2xl '
            >
              <div className='flex flex-col w-full justify-center gap-4 pt-10'>
                <div className='grid grid-cols-1 2sm:grid-cols-2 gap-x-8 gap-y-4 w-full'>
                  <div className='2sm:col-span-2 col-span-1'>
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
                    <div className='absolute top-[40%] sm:right-5 right-2 z-[60]'>
                      <Tooltip
                        showArrow
                        content={t('form.tooltip')}
                        color='default'
                        className='text-black'
                      >
                        <button>
                          <IoIosInformationCircle className='md:text-lg sm:text-md text-sm' />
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

                  <div className='grid grid-rows-[auto_1fr] gap-2 items-center w-full sm:h-full h-48 _bg-slate-500'>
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
                      className={`text-[#c0c0c0] bg-[#31313171] _bg-red-700 h-full border-1 p-3 ${
                        isTextareaDisabled
                          ? 'opacity-50 cursor-not-allowed'
                          : ''
                      } h-full w-full resize-none overflow-auto`}
                      tabIndex={0}
                    />
                  </div>
                  <RadioGroup
                    label={`${t('form.pathQuestion')} *`}
                    size='xs'
                    name='path'
                    onChange={(e) => setSelectedPath(e.target.value)}
                    className='text-md text-center '
                  >
                    <Radio value='포털 검색'>
                      <p className={`${radioFontClass}`}>{t('form.pathOption.1')}</p>
                    </Radio>
                    <Radio value='지인 추천'>
                      <p className={`${radioFontClass}`}>{t('form.pathOption.2')}</p>
                    </Radio>
                    <Radio value='돌비 애트모스 무료 제작'>
                      <p className={`${radioFontClass}`}>{t('form.pathOption.3')}</p>
                    </Radio>
                    <Radio value='프로모션'>
                      <p className={`${radioFontClass}`}>{t('form.pathOption.4')}</p>
                    </Radio>
                    <Radio value='이전 이용 시 만족'>
                      <p className={`${radioFontClass}`}>{t('form.pathOption.5')}</p>
                    </Radio>
                    <Radio value='기타'>
                    <p className={`${radioFontClass}`}>{t('form.pathOption.6')}</p>
                    </Radio>
                  </RadioGroup>
                </div>
                <div className='flex flex-col justify-center items-center w-full h-full _bg-slate-500 mt-5'>
                  <div className='flex items-center gap-2 mb-8'>
                    <input
                      type='checkbox'
                      id='privacy-consent'
                      required
                      className='w-4 h-4 accent-blue'
                    />
                    <label
                      htmlFor='privacy-consent'
                      className='_sm:text-xm text-xs'
                    >
                      {t('form.privacy')}
                    </label>
                  </div>
                  <div className='relative group'>
                    <div className='absolute -inset-0.5 bg-gradient-to-r from-pink via-blue to-mint rounded-full blur-md opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100'></div>
                    <button
                      type='submit'
                      className='relative flex justify-center items-center w-[93px] h-[43px] rounded-full transition-all duration-500 ease-in-out overflow-hidden '
                    >
                      <div className='absolute inset-0 bg-gradient-to-r from-pink via-blue to-mint group-hover:opacity-100 transition-opacity duration-500'></div>
                      <div className='relative z-10 flex flex-col justify-center items-center w-[90px] h-[40px] bg-[#222222] rounded-full text-[#f2f2f2] text-center text-[16px]'>
                        <p className='leading-none align-middle pb-1'>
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
