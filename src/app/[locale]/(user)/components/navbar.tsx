'use client';

// import Link from 'next/link';
import { Link, useRouter, usePathname } from '@/i18n/routing';

import { useParams } from 'next/navigation';
import { useState } from 'react';
import { IoCloseSharp } from 'react-icons/io5';
import GoToHome from './goToHome';

const menu = 'text-white mx-1 px-4 text-[14px] font-thin';
const menu_md =
  'flex justify-center items-center w-screen h-14 _bg-red-500  cursor-pointer text-[12px]';
const lang = 'border-1 px-2 py-1 text-[11px] _rounded-full';
const lang_md = 'border-1 px-3 py-1 text-[10px]';
export default function NavBar() {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const changeLanguage = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale }); // ✅ locale 값만 변경
  };
  return (
    <>
      <nav className='font-dm_mono text-white '>
        <div
          className={`md:hidden fixed w-full h-[70px] ${isOpen ? 'bg-black' : 'bg-[#00000066]'} backdrop-blur-md z-[200]`}
        >
          {isOpen ? <GoToHome /> : ''}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='fixed right-3 translate-y-1/2 flex justify-center items-center w-8 h-8 cursor-pointer'
          >
            <div
              className={`absolute w-6 h-6 rounded-full border-3 border-white _bg-fuchsia-500 transition-all duration-400 
              ${isOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}
            ></div>
            <div
              className={`absolute w-8 h-8 _bg-fuchsia-500 transition-all duration-300 
              ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
            >
              <IoCloseSharp className='text-3xl' />
            </div>
          </button>
        </div>

        <div
          className={`md:hidden fixed pt-[70px] left-0 flex flex-col items-center h-full w-full bg-black transition-all duration-600 z-[190]
          ${
            isOpen
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-[-70px] pointer-events-none'
          }`}
        >
          <Link
            href={`/promotion`}
            className={`${menu_md}`}
            onClick={() => setIsOpen(false)}
          >
            PROMOTION
          </Link>
          <Link
            href={`/albums`}
            className={`${menu_md}`}
            onClick={() => setIsOpen(false)}
          >
            ALBUMS
          </Link>
          <Link
            href={`/contact`}
            className={`${menu_md}`}
            onClick={() => setIsOpen(false)}
          >
            CONTACT
          </Link>
          <div className='flex items-center my-14 gap-4'>
            <button
              className={`${lang_md} ${params.locale === 'ko' ? '' : 'text-gray-600 border-gray-600'}`}
              onClick={() => changeLanguage('ko')}
            >
              KO
            </button>
            <button
              className={`${lang_md} ${params.locale === 'en' ? '' : 'text-gray-600 border-gray-600'}`}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
            <button
              className={`${lang_md} ${params.locale === 'jp' ? '' : 'text-gray-600 border-gray-600'}`}
              onClick={() => changeLanguage('jp')}
            >
              JP
            </button>
          </div>
        </div>
        <div className='hidden md:flex w-screen fixed h-[80px] px-10 _bg-black bg-[#000000a0] backdrop-blur-md justify-between items-center z-50 '>
          <div>
            <Link className={`${menu}`} href={`/promotion`}>
              PROMOTION
            </Link>
            <Link className={`${menu}`} href={`/albums`}>
              ALBUMS
            </Link>
          </div>
          <div className='flex items-center'>
            <Link className={`${menu}`} href={`/contact`}>
              CONTACT
            </Link>
            <div className='flex items-center mx-4'>
              <button
                className={`${lang} _rounded-r ${params.locale === 'ko' ? '' : 'text-gray-600 border-gray-600 _border-r-0'}`}
                onClick={() => changeLanguage('ko')}
              >
                KO
              </button>
              <button
                className={`${lang} _rounded-l ${params.locale === 'en' ? '' : 'text-gray-600 border-gray-600 _åborder-l-0'}`}
                onClick={() => changeLanguage('en')}
              >
                EN
              </button>
              <button
                className={`${lang} _rounded-r ${params.locale === 'jp' ? '' : 'text-gray-600 border-gray-600 _border-r-0 _border-l-0 '}`}
                onClick={() => changeLanguage('jp')}
              >
                JP
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
