import { imgUpload,imgGet } from '../utils/imageFile';
import DeleteButton from './DeleteButton';
import Image from 'next/image';

export default async function AlbumControl() {
  // 서버에서 이미지 목록을 가져오는 함수
  const images = await imgGet();

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center gap-4">
      <form action={imgUpload}>
        <input
          type="file"
          name="file"
          accept={'.png,.jpg,.jpeg,.webp'}
        />
        <button className="bg-slate-500 py-2 w-40 rounded-lg cursor-pointer">
          Upload Images
        </button>
      </form>

      <div className="grid grid-cols-3 gap-4">
        {images.map((image) => (
          <div key={image.name} className="relative">
            <Image
              src={image.path} 
              alt={image.name}
              width={256}
              height={256}
              className="object-cover"
              unoptimized
              priority
            />
            <DeleteButton fileName={image.name} />
          </div>
        ))}
      </div>
    </div>
  );
}
