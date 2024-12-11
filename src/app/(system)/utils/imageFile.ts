import { promises as fs } from 'fs';
import path from 'path';

export async function imgUpload(formData: FormData) {
  'use server';
  const file = formData.get('file') as File;
  console.log(file);
  if (!file || file.size === 0) {
    return { error: 'No File Uploaded' };
  }
  const data = await file.arrayBuffer();
  await fs.writeFile(`${process.cwd()}/tmp/${file.name}`, Buffer.from(data));
}
