import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

// 에러 타입 정의
interface DatabaseError {
  message: string;
  code?: string;
  errno?: number;
  sqlState?: string;
  sqlMessage?: string;
}

export async function GET(
  _,
  { params }: { params: { id: string } }
){
  try {
    console.log('Requested ID:', params.id);

    const sql = `SELECT * FROM album WHERE album_upc = ?`;
    const result = await query(sql, [params.id]);
    console.log('Query result:', result);

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Error fetching album:', error);
    return NextResponse.json(
      { error: 'Failed to fetch album' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const sql = `DELETE FROM sound360.album WHERE album_upc = ?`;
    const result = await query(sql, [id]);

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
      { error: 'Failed to delete data', details: dbError.message },
      { status: 500 }
    );
  }
}
