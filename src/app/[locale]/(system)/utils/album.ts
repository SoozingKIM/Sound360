import { revalidatePath } from 'next/cache';
import { query } from './db';
import { redirect } from 'next/navigation';

type Album = {
  id: string;
  album_title: string;
  artist_name: string;
  release_date: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
  display_order: number;
};

export async function createAlbum(formData: FormData) {
  'use server';
  const queryString = `
    INSERT INTO albums (album_title, artist_name, release_date, is_public)
    VALUES ($1, $2, $3, $4)
  `;
  const albumTitle = formData.get('album title') as string;
  const artistName = formData.get('artist name') as string;
  const releaseDate = formData.get('release date') as string;
  const isPublic = formData.get('is public') === 'on' ? true : false;

  await query(queryString, [albumTitle, artistName, releaseDate, isPublic]);
  revalidatePath('/admin');
}

export async function getAlbums(): Promise<Album[]> {
  'use server';
  const result = await query(
    'SELECT * FROM albums ORDER BY created_at DESC',
    []
  );
  const formattedDate = (date: string, time: boolean = true) => {
    if (time) {
      return (
        date.toISOString().split('T')[0] +
        ' ' +
        date.toISOString().split('T')[1].split('.')[0]
      );
    }
    return date.toISOString().split('T')[0];
  };

  return result.map((album) => ({
    id: album.id,
    album_title: album.album_title,
    artist_name: album.artist_name,
    release_date: formattedDate(album.release_date, false),
    created_at: formattedDate(album.created_at),
    updated_at: formattedDate(album.updated_at),
    is_public: album.is_public,
    display_order: album.display_order,
  }));
}

export async function updateAlbum() {
  'use server';
  const queryString = `
    UPDATE albums SET album_title = $1, artist_name = $2, release_date = $3 WHERE id = $4
  `;
  // const albumTitle = formData.get('album title') as string;
  // const artistName = formData.get('artist name') as string;
  // const releaseDate = formData.get('release date') as string;
  // const id = formData.get('id') as string;
  // await query(queryString, [albumTitle, artistName, releaseDate, id]);
}

export async function deleteAlbum(formData: FormData) {
  'use server';
  const queryString = `
    DELETE FROM albums WHERE id = $1
  `;
  const id = formData.get('albumId') as string;
  await query(queryString, [id]);
  revalidatePath('/admin');
}
