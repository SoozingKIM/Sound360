export default function ProcessCard() {
  return (
    <>
      <div className='_process-card flex flex-col gap-[50px] bg-slate-600 rounded-3xl grow px-[16px] pt-[16px] h-[240px] group hover:grow-[2.5]'>
        <div className='flex flex-row items-center justify-between w-[100%]'>
          <div className='flex'>
            <p>1</p>
          </div>
          <div className='h-[50px] w-[50px] bg-green-400 _rounded-full origin-center rotate-45 group-hover:rotate-0'></div>
        </div>
        <div>
          {/* <div className='flex justify-center bg-zinc-500 mb-[20px]'>
            <p>content 내용</p>
          </div> */}
          <div className='opacity-0 group-hover:opacity-100'>
            <p>아에이오우 어쩌고 저쩌고 샬라샬라 길게길게 말하기</p>
          </div>
        </div>
      </div>
    </>
  );
}
