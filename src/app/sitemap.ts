import { query } from '@/lib/db';
import type { MetadataRoute } from 'next';

const baseUrl = 'https://sound360music.com';
const pages = [
  { path: '', priority: 1.0 },
  { path: 'promotion', priority: 0.8 },
  { path: 'albums', priority: 0.8 },
  { path: 'contact', priority: 0.8 },
];

export async function getAllAlbums() {
  const result = await query('SELECT * FROM albums WHERE is_public = true', []);

  const data = result.map((album) => ({
    id: album.id,
    updated_at: album.updated_at,
  }));

  return data;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const albums = await getAllAlbums();

  const staticPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${baseUrl}/${page.path}`,
    lastModified: new Date(),
    priority: page.priority,
    alternates: {
      languages: {
        ko: `${baseUrl}/ko/${page.path}`,
        en: `${baseUrl}/en/${page.path}`,
        'x-default': `${baseUrl}/${page.path}`,
      },
    },
  }));

  const albumsMap: MetadataRoute.Sitemap = albums.map((album) => ({
    url: `${baseUrl}/albums/${album.id}`,
    lastModified: new Date(album.updated_at), // DB 업데이트 날짜 적용
    priority: 0.8,
    alternates: {
      languages: {
        ko: `${baseUrl}/ko/albums/${album.id}`,
        en: `${baseUrl}/en/albums/${album.id}`,
        'x-default': `${baseUrl}/albums/${album.id}`, // 기본 URL 설정
      },
    },
  }));

  console.log(staticPages, albumsMap);
  return [...staticPages, ...albumsMap];
}
