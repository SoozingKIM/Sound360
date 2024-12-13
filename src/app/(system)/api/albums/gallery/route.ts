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
  request: Request
): Promise<NextResponse<GalleryData[] | { error: string }>> {
  try {
    // 간단한 쿼리로 테스트
    // const testResult = await query('SHOW TABLES', []);
    // console.log('Database connection test:', testResult);
    const columns = `album_upc, album_title, artist_name, image_path, release_date`;
    const sql=`SELECT ${columns} FROM album WHERE is_public = 1 ORDER BY display_order DESC`;
    const result = await query(sql, []);
    console.log('Query result:', result);
    console.log('Real result:', NextResponse.json(result));

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gallery data' },
      { status: 500 }
    );
  }
}
