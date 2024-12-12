'use client';

import { imgDelete } from '../utils/imageFile';

interface DeleteButtonProps {
  fileName: string;
}

export default function DeleteButton({ fileName }: DeleteButtonProps) {
  const handleDelete = async () => {
    const result = await imgDelete(fileName);
    if (result.error) {
      console.error(result.error);
    } else {
      console.log('File deleted successfully');
      // 필요한 경우 여기서 페이지 새로고침이나 상태 업데이트를 수행
      window.location.reload();
    }
  };

  return (
    <button 
      onClick={handleDelete}
      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full"
    >
      Delete
    </button>
  );
}