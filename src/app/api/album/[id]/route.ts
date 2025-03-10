import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

export async function GET(_, { params }: { params: { id: string } }) {
  const { id } = params;
  const sql = neon(process.env.DATABASE_URL!);
  try {
    const result =
      await sql`SELECT id, album_title, artist_name, image_path, release_date FROM albums WHERE id=${id};`;

    const album = result.map((album) => ({
      ...album,
      release_date: album.release_date.toISOString().split('T')[0],
    }));

    return NextResponse.json(album);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch data', details: error },
      { status: 500 }
    );
  }
}
