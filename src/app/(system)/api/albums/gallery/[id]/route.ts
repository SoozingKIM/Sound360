import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

interface GalleryData {
  id: number;
  album_id: number;
  image_url: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
): Promise<NextResponse<GalleryData | { error: string }>> {
  try {
    // 간단한 쿼리로 테스트
    // const testResult = await query('SHOW TABLES', []);
    // console.log('Database connection test:', testResult);
    const columns = `album_upc, album_title, artist_name, image_path, release_date, album_description`;
    const sql=`SELECT ${columns} FROM album WHERE album_upc = ?`;
    const result = await query(sql, [params.id]);
    console.log('Query result:', result);
    console.log('Real result:', NextResponse.json(result));

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error:any) {
    // 더 자세한 에러 정보 로깅
    console.error('Database Error:', {
      message: error.message,
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage,
    });

    return NextResponse.json(
      {
        error: 'Database error',
        details: error.message,
        code: error.code,
      },
      { status: 500 }
    );
  }
}
