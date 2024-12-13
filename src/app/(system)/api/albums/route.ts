import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

interface AlbumData {
  id: number;
  title: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export async function GET(
  request: Request
): Promise<NextResponse<AlbumData[] | { error: string }>> {
  try {
    // 간단한 쿼리로 테스트
    // const testResult = await query('SHOW TABLES', []);
    // console.log('Database connection test:', testResult);

    const sql=`SELECT * FROM album`;
    const result = await query(sql, []);
    console.log('Query result:', result);
    console.log('Real result:', NextResponse.json(result));

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Database Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch albums' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request
): Promise<NextResponse<{ success: boolean } | { error: string }>> {
  try {
    const { album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public } = await request.json();

    const sql = `
      INSERT INTO sound360.album (album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public];
    const result = await query(sql, params);

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error creating album:', error);
    return NextResponse.json(
      { error: 'Failed to create album' },
      { status: 500 }
    );
  }
}

