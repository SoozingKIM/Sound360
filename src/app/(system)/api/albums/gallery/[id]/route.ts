import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

interface DatabaseError {
  message: string;
  code?: string;
  errno?: number;
  sqlState?: string;
  sqlMessage?: string;
}

export async function GET(_, { params: { id } }: { params: { id: string } }) {
  try {
    // 간단한 쿼리로 테스트
    // const testResult = await query('SHOW TABLES', []);
    // console.log('Database connection test:', testResult);
    const columns = `album_upc, album_title, artist_name, image_path, release_date, album_description`;
    const sql = `SELECT ${columns} FROM album WHERE album_upc = ?`;
    const result = await query(sql, [id]);
    console.log('Query result:', result);
    console.log('Real result:', NextResponse.json(result));

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    const dbError = error as DatabaseError;
    console.error('Database Error:', {
      message: dbError.message,
      code: dbError.code,
      errno: dbError.errno,
      sqlState: dbError.sqlState,
      sqlMessage: dbError.sqlMessage,
    });

    return NextResponse.json(
      {
        error: 'Database error',
        details: dbError.message,
        code: dbError.code,
      },
      { status: 500 }
    );
  }
}
