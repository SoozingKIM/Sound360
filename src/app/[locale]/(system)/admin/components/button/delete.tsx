import { deleteAlbum } from '@/app/[locale]/(system)/utils/album';

type ButtonProps = {
  children: React.ReactNode;
  type?: 'update' | 'delete';
  className?: string;
  albumId: string;
};

export default function DeleteBtn({
  children,
  type,
  className = '',
  albumId,
}: ButtonProps) {
  if (type === 'update') {
    // return (
    //   <form action={updateAlbum}>
    //     <input type='hidden' name='albumId' value={albumId} />
    //     <button
    //       type='submit'
    //       className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'
    //     >
    //       삭제
    //     </button>
    //   </form>
    // );
  }
  if (type === 'delete') {
    return (
      <form action={deleteAlbum}>
        <input type='hidden' name='albumId' value={albumId} />
        <button
          type='submit'
          className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'
        >
          {children}
        </button>
      </form>
    );
  }
}
