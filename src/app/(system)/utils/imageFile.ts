'use server';

import { promises as fs } from 'fs';
import path from 'path';

type ImageFile = {
  name: string;
  path: string;
};

export async function imgUpload(formData: FormData): Promise<void> {
  const file = formData.get('file') as File;
  if (!file || file.size === 0) {
    throw new Error('No File Uploaded');
  }
  const data = await file.arrayBuffer();
  await fs.writeFile(
    `${process.cwd()}/src/app/tmp/${file.name}`,
    Buffer.from(data)
  );
}

export async function imgGet(): Promise<ImageFile[]> {
  'use server';
  const tmpDir = path.join(process.cwd(), 'src/app/tmp');
  const files = await fs.readdir(tmpDir);
  return files.map((file) => ({
    name: file,
    path: `/api/images?file=${file}`,
  }));
}

export async function imgDelete(fileName: string) {
  try {
    const filePath = path.join(process.cwd(), 'src/app/tmp', fileName);
    await fs.unlink(filePath);
    return { success: true };
  } catch (error: unknown) {
    console.error('Error processing image file:', error);
    throw new Error(
      `Failed to process image file: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
