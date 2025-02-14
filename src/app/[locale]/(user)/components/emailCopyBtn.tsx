'use client';

import { useTranslations } from 'next-intl';

export default function EmailCopyBtn() {
  const t = useTranslations('Home');
  const handleCopy = () => {
    const textToCopy = 'audioguy.sound360@gmail.com';
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert(t('Content3_btn_copy'));
      })
      .catch((err) => {
        console.error('복사 실패:', err);
      });
  };
  return (
    <>
      <button
        className='px-8 py-3 border-1 rounded-full cursor-pointer text-content hover:animate-none hover:bg-[#ADFF3E] hover:text-black transition-all duration-500 animate-buttonBlinkGreen'
        onClick={handleCopy}
      >
        <p>{t('Content3_btn')} 📋</p>
        {/* 클릭하면 이메일 주소 복사되고 토스트 ui 뜨게 */}
      </button>
    </>
  );
}
