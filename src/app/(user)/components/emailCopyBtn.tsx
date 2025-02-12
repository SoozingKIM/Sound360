'use client';

export default function EmailCopyBtn() {
  const handleCopy = () => {
    const textToCopy = 'audioguy.sound360@gmail.com';
    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        alert('텍스트가 복사되었습니다!');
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
        <p>문의 하러 가기 📋</p>
        {/* 클릭하면 이메일 주소 복사되고 토스트 ui 뜨게 */}
      </button>
    </>
  );
}
