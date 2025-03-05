'use client';

import { createAlbum } from '../../utils/album';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { convertToWebp } from '../../utils/convertWebp';
import { useFormState } from 'react-dom';

export default function AdminPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [state, formAction] = useFormState(createAlbum, null);
  const formRef = useRef<HTMLFormElement>(null);

  const handleImageProcess = async (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;

    try {
      const originalName = file.name.replace(/\.[^/.]+$/, '');
      const webpBlob = await convertToWebp(file);

      // 미리보기 설정
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(webpBlob);

      // FormData 업데이트
      const webpFile = new File([webpBlob], `${originalName}.webp`, {
        type: 'image/webp',
      });
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(webpFile);

      const inputElement = document.querySelector(
        'input[name="album cover"]'
      ) as HTMLInputElement;
      if (inputElement) {
        inputElement.files = dataTransfer.files;
      }
    } catch (error) {
      console.error('이미지 변환 실패:', error);
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await handleImageProcess(file);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files?.[0];
    if (file) await handleImageProcess(file);
  };

  const Logo = () => (
    <svg className='h-[40px] w-[40px]' x='0px' y='0px' viewBox='0 0 24 24'>
      <path fill='transparent' d='M0,0h24v24H0V0z' />
      <path
        fill='#fff'
        d='M20.5,5.2l-1.4-1.7C18.9,3.2,18.5,3,18,3H6C5.5,3,5.1,3.2,4.8,3.5L3.5,5.2C3.2,5.6,3,6,3,6.5V19  c0,1.1,0.9,2,2,2h14c1.1,0,2-0.9,2-2V6.5C21,6,20.8,5.6,20.5,5.2z M12,17.5L6.5,12H10v-2h4v2h3.5L12,17.5z M5.1,5l0.8-1h12l0.9,1  H5.1z'
      />
    </svg>
  );

  const label = 'bg-transparent';
  const input =
    'focus:outline-none border-1 ml-3 bg-zinc-800 rounded-sm p-[3px]';

  const handleAction = async (formData: FormData) => {
    const result = await createAlbum(formData);
    if (result.success) {
      formRef.current?.reset();
      setPreview(null);
    }
  };

  return (
    <div className='pt-[100px] flex _flex-col gap-5 justify-center items-center h-auto w-full _bg-red-400'>
      <form
        ref={formRef}
        className='flex flex-col justify-center items-center h-auto w-auto px-10 gap-10 bg-zinc-900 rounded-3xl py-8'
        action={handleAction}
      >
        <h2 className='text-3xl font-bold text-white _mb-5'>앨범 추가</h2>
        <div className='grid md:grid-cols-2 grid-cols-1 gap-5 place-items-center items-center h-auto w-[650px] _bg-blue'>
          <label
            className='flex flex-col justify-center items-center h-[200px] w-[200px] cursor-pointer border-dashed border-2 border-gray-300 rounded-2xl gap-5'
            onDragOver={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onDrop={handleDrop}
          >
            <input
              type='file'
              name='album cover'
              accept='image/*'
              className='hidden'
              onChange={handleImageChange}
            />
            {preview ? (
              <Image
                src={preview}
                alt='미리보기'
                width={200}
                height={200}
                className='h-full w-full object-cover rounded-2xl'
              />
            ) : (
              <>
                <Logo />
                <p className='preview_msg'>클릭 혹은 드롭하세요.</p>
              </>
            )}
          </label>
          <div className='flex flex-col justify-center items-start _h-[300px] _w-[300px] gap-3 font-thin _bg-red-900'>
            <label className={`${label}`}>
              album title
              <input
                type='text'
                name='album title'
                className={`${input}`}
                autoComplete='off'
                required
              />
            </label>
            <label className={`${label}`}>
              artist name
              <input
                type='text'
                name='artist name'
                className={`${input}`}
                autoComplete='off'
                required
              />
            </label>
            <label className={`${label}`}>
              release date
              <input
                type='date'
                name='release date'
                className={`${input} [&::-webkit-calendar-picker-indicator]:invert`}
                autoComplete='off'
                required
              />
            </label>
            <label className={`${label}`}>
              공개 여부
              <input
                type='checkbox'
                name='is public'
                className={`${input}`}
                defaultChecked
              />
            </label>
          </div>
        </div>
        <button
          type='submit'
          className='border-zinc-700 border-2 bg-zinc-800 hover:bg-zinc-700 text-white px-7 py-3 rounded-xl text-[14px]'
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
}
