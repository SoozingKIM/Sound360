'use client';

import { IoCloseSharp } from 'react-icons/io5';
import { useRouter } from 'next/navigation';
import { useCallback, useRef, useEffect, DispatchWithoutAction } from 'react';

export default function Modal({
  toggle,
  children,
}: {
  toggle?: DispatchWithoutAction;
  // returnPath?: string;
  children: React.ReactNode;
}) {
  const overlay = useRef(null);
  const wrapper = useRef(null);
  const router = useRouter();

  const onDismiss = useCallback(() => {
    if (toggle) return toggle();
    else router.back();
  }, [toggle, router]);

  // const onClick: MouseEventHandler = useCallback(
  //   (e) => {
  //     if (e.target === overlay.current || e.target === wrapper.current) {
  //       if (onDismiss) onDismiss();
  //     }
  //   },
  //   [onDismiss, overlay, wrapper]
  // );

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    },
    [onDismiss]
  );

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onKeyDown]);

  return (
    <div
      ref={overlay}
      className='fixed h-full w-full z-[999] left-0 right-0 top-0 bottom-0 mx-auto bg-black/60 p-4 backdrop-blur-[3px]'
    >
      <div
        ref={wrapper}
        className='absolute flex justify-center items-center w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 _bg-sky-400 '
      >
        <div className='relative bg-[#f2f2f2] border-1 border-[#00000012] flex flex-col justify-center items-center rounded-xl px-4 py-4 sm:px-10 h-full lg:w-[650px] md:w-[550px] sm:w-[450px] w-full'>
          {children}
          <button
            onClick={onDismiss}
            type='button'
            className='absolute top-4 left-4 flex justify-center items-center h-[13px] w-[13px] bg-[#454545] rounded-full hover:bg-purple '
          >
            <IoCloseSharp className='opacity-0 hover:opacity-100 text-sm text-zinc-200 ' />
          </button>
        </div>
      </div>
    </div>
  );
}
