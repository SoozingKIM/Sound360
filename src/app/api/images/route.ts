export const runtime = 'edge';

import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    // URL에서 파일명을 쿼리 파라미터로 추출
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('file');

    if (!filename) {
      return new NextResponse('Filename is required', { status: 400 });
    }

    const filePath = path.join(process.cwd(), 'src/app/tmp', filename);
    console.log('Trying to access file:', filePath); // 디버깅을 위한 로그

    const fileBuffer = await fs.readFile(filePath);

    const ext = path.extname(filename).toLowerCase();
    let contentType = 'image/jpeg';

    if (ext === '.png') contentType = 'image/png';
    else if (ext === '.webp') contentType = 'image/webp';
    else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.error('Image load error:', error);
    return new NextResponse('Image not found', { status: 404 });
  }
}
