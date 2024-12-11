import { imgUpload } from '../utils/imageFile';

export default async function AlbumControl() {
  return (
    <>
      <div className="w-screen h-screen flex justify-center items-center">
        <form action={imgUpload}>
          <input type="file" name="file" accept={'.png,.jpg,.jpeg,.webp'} />
          <button className="bg-slate-500 py-2 w-40 rounded-lg cursor-pointer">
            Upload Images
          </button>
        </form>
      </div>
    </>
  );
}
