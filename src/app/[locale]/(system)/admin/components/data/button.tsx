'use client';
import { deleteAlbum, updateAlbum } from '@/app/[locale]/(system)/utils/album';
import { useFormState } from 'react-dom';

type ButtonProps = {
  children: React.ReactNode;
  type?: 'update' | 'delete';
  className?: string;
  albumId: string;
};

export default function Button({ children, type, albumId }: ButtonProps) {
  const handleDelete = async (_, formData: FormData) => {
    const isConfirmed = window.confirm('정말 삭제 하시겠습니까?');
    if (isConfirmed) return await deleteAlbum(formData);
    return null;
  };

  const [state, formAction] = useFormState(handleDelete, null);

  if (type === 'update') {
    return (
      <form action={updateAlbum}>
        <input type='hidden' name='albumId' value={albumId} />
        <button
          type='submit'
          className='bg-slate-100 hover:bg-slate-200 text-black px-3 py-1 rounded'
        >
          {children}
        </button>
      </form>
    );
  }
  if (type === 'delete') {
    return (
      <form action={formAction}>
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
