'use server';

import { R2 } from './storage';
import { revalidatePath } from 'next/cache';
import { query } from '@/lib/db';
import { PutObjectCommand } from '@aws-sdk/client-s3';

type Album = {
  id: string;
  album_title: string;
  artist_name: string;
  release_date: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
  display_order: number;
  image_path: string;
};

interface AlbumsResponse {
  albums: Album[];
  totalCount: number;
}

export async function createAlbum(formData: FormData) {
  const albumCoverFile = formData.get('album cover') as File;
  let imagePath = '';

  if (albumCoverFile && albumCoverFile.size > 0) {
    const albumCoverFileName = albumCoverFile.name;
    const albumCoverFileBuffer = await albumCoverFile.arrayBuffer();

    try {
      await R2.send(
        new PutObjectCommand({
          Bucket: process.env.R2_BUCKET_NAME,
          Key: albumCoverFileName,
          Body: new Uint8Array(albumCoverFileBuffer),
          ContentType: albumCoverFile.type,
        })
      );
      imagePath = `${process.env.R2_PUBLIC_URL}/${albumCoverFileName}`;
    } catch (error) {
      console.error(error);
    }
  }

  const queryString = `
    INSERT INTO albums (album_title, artist_name, release_date, is_public, image_path)
    VALUES ($1, $2, $3, $4, $5)
  `;

  const albumTitle = formData.get('album title') as string;
  const artistName = formData.get('artist name') as string;
  const releaseDate = formData.get('release date') as string;
  const isPublic = formData.get('is public') === 'on' ? true : false;

  try {
    await query(queryString, [
      albumTitle,
      artistName,
      releaseDate,
      isPublic,
      imagePath,
    ]);
    revalidatePath('/admin');
    return { success: true, message: '앨범이 성공적으로 생성되었습니다.' };
  } catch (error) {
    console.error(error);
    return { success: false, message: '앨범 생성 중 오류가 발생했습니다.' };
  }
}

export async function getAllAlbums(): Promise<AlbumsResponse> {
  const result = await query(
    'SELECT *, COUNT(*) OVER() as total_count FROM albums ORDER BY created_at DESC',
    []
  );
  const formattedDate = (date: Date, time: boolean = true) => {
    if (time) {
      return (
        date.toISOString().split('T')[0] +
        ' ' +
        date.toISOString().split('T')[1].split('.')[0]
      );
    }
    return date.toISOString().split('T')[0];
  };

  const totalCount: number = result[0]?.total_count || 0;

  const data: Album[] = result.map((album) => ({
    id: album.id,
    album_title: album.album_title,
    artist_name: album.artist_name,
    release_date: formattedDate(album.release_date, false),
    created_at: formattedDate(album.created_at),
    updated_at: formattedDate(album.updated_at),
    is_public: album.is_public,
    display_order: album.display_order,
    image_path: album.image_path,
  }));

  return { albums: data, totalCount };
}

export async function updateAlbum() {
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
  const queryString = `
    DELETE FROM albums WHERE id = $1
  `;
  const id = formData.get('albumId') as string;

  try {
    await query(queryString, [id]);
    revalidatePath('/admin');
  } catch (error) {
    console.error(error);
  }
}
