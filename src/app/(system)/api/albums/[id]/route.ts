import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(_, { params:{id} }: { params: { id: string } }) {
  try {
    console.log('Requested ID:', id);

    // 데이터베이스 연결 테스트
    // const testResult = await query('SHOW TABLES', []);
    // console.log('Database connection test:', testResult);

    // SQL 쿼리에 매개변수를 배열로 전달
    const sql=`SELECT * FROM album WHERE album_upc = ?`;
    const result = await query(sql, [id]);
    console.log('Query result:', result);
    console.log('Real result:', NextResponse.json(result));

    if (!result) {
      return NextResponse.json({ error: 'No data found' }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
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


export async function DELETE(request: Request,{ params }: { params: { id: string } }) {
  try {
    const { id } =params;

    const sql = `DELETE FROM sound360.album WHERE album_upc = ?`;
    // const params = [album_upc];
    const result = await query(sql, [id]);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete data' }, { status: 500 });
  }
}
