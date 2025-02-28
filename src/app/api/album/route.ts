import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const sql = neon(process.env.DATABASE_URL!);

    const { title, artist, releaseDate } = await req.json();

    const result = await sql`
      INSERT INTO albums (album_title, artist_name, release_date)
      VALUES (${title}, ${artist}, ${releaseDate})
    `;
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error creating album:', error);
    return NextResponse.json(
      { error: 'Failed to create album' },
      { status: 500 }
    );
  }
}
