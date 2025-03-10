import { NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams?.get('limit') || '10', 10);
  const offset = parseInt(searchParams?.get('offset') || '0', 10);

  try {
    const sql = neon(process.env.DATABASE_URL!);

    const result = await sql`
      SELECT id, album_title, artist_name, image_path, release_date, COUNT(*) OVER() as total_count
      FROM albums
      WHERE is_public = true
      ORDER BY created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const albums = result.map((album) => ({
      id: album.id,
      album_title: album.album_title,
      artist_name: album.artist_name,
      image_path: album.image_path,
      release_date: album.release_date?.toISOString(),
    }));

    const totalCount = result[0]?.total_count || 0;

    return NextResponse.json(albums, {
      status: 200,
      headers: {
        'X-Total-Count': totalCount.toString(),
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: '서버 오류 발생', error: String(error) },
      { status: 500 }
    );
  }
}
