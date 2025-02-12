'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { IoCloseSharp } from 'react-icons/io5';

const menu = 'text-white mx-1 px-4 text-[14px] font-thin';
const menu_md =
  'flex justify-center items-center w-screen h-14 _bg-red-500  cursor-pointer text-[12px]';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className='font-dm_mono '>
        <div
          className={`md:hidden fixed w-full h-[70px] ${isOpen ? 'bg-black' : 'bg-[#000000a0]'} backdrop-blur-md z-50`}
        >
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
          className={`md:hidden fixed top-[70px] left-0 flex flex-col h-full w-full bg-black z-50 transition-all duration-600 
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
          <Link
            href={`/`}
            className={`${menu_md}`}
            onClick={() => setIsOpen(false)}
          >
            EMPTY
          </Link>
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
          <div>
            <Link className={`${menu}`} href={`/contact`}>
              CONTACT
            </Link>
            <Link className={`${menu}`} href={`/`}>
              EMPTY
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
