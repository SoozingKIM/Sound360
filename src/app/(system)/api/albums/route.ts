import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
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


export async function POST(request: Request) {
  try {
    const { album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public } = await request.json();

    const sql = `
      INSERT INTO sound360.album (album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [album_upc, album_title, artist_name, image_path, album_description, release_date, display_order, is_public];
    const result = await query(sql, params);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to insert data' }, { status: 500 });
  }
}

