import { query } from '@/lib/db';
import type { MetadataRoute } from 'next';

export async function getAllAlbums() {
  const result = await query(
    'SELECT * FROM albums ORDER BY created_at DESC',
    []
  );

  const data = result.map((album) => ({
    id: album.id,
    updated_at: album.updated_at,
  }));

  return data;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const albums = await getAllAlbums();
  const albumsMap: MetadataRoute.Sitemap = albums.map((album) => ({
    url: `https://sound360music.com/en/albums/${album.id}`,
    lastModified: new Date(),
    priority: 0.8,
  }));

  return [
    {
      url: 'https://sound360music.com/en',
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: 'https://sound360music.com/en/promotion',
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://sound360music.com/en/albums',
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://sound360music.com/en/contact',
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://sound360music.com/ko',
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: 'https://sound360music.com/ko/promotion',
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://sound360music.com/ko/albums',
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: 'https://sound360music.com/ko/contact',
      lastModified: new Date(),
      priority: 0.8,
    },
    ...albumsMap,
  ];
}
