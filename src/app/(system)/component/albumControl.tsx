import { promises as fs } from 'fs';

export default async function AlbumControl() {
  async function action(formData: FormData) {
    'use server';
    const file = formData.get('file') as File;
    console.log(file);
    if (!file || file.size === 0) {
      return { error: 'No File Uploaded' };
    }
    const data = await file.arrayBuffer();
    await fs.writeFile(`${process.cwd()}/tmp/${file.name}`, Buffer.from(data));
  }
  return (
    <>
      <div className="w-screen h-screen flex justify-center items-center">
        <form action={action}>
          <input type="file" name="file" accept={'.png,.jpg,.jpeg,.webp'} />
          <button className="bg-slate-500 py-2 w-40 rounded-lg cursor-pointer">
            Upload Images
          </button>
        </form>
      </div>
    </>
  );
}
