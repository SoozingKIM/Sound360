import { query } from '@/lib/db';
import type { MetadataRoute } from 'next';

const locales = ['ko', 'en']; // 다국어 지원 목록
const baseUrl = 'https://sound360music.com';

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

  const staticPages: MetadataRoute.Sitemap = [
    { path: '', priority: 1.0 },
    { path: 'promotion', priority: 0.8 },
    { path: 'albums', priority: 0.8 },
    { path: 'contact', priority: 0.8 },
  ].flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/${path}`,
      lastModified: new Date(),
      priority,
      alternateRefs: [
        { href: `${baseUrl}/ko/${path}`, hreflang: 'ko' },
        { href: `${baseUrl}/en/${path}`, hreflang: 'en' },
        { href: `${baseUrl}/${path}`, hreflang: 'x-default' },
      ],
    }))
  );
  const albumsMap: MetadataRoute.Sitemap = albums.flatMap((album) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/albums/${album.id}`,
      lastModified: new Date(album.updated_at), // DB 업데이트 날짜 적용
      priority: 0.8,
      alternateRefs: [
        { href: `${baseUrl}/ko/albums/${album.id}`, hreflang: 'ko' },
        { href: `${baseUrl}/en/albums/${album.id}`, hreflang: 'en' },
        { href: `${baseUrl}/albums/${album.id}`, hreflang: 'x-default' }, // 기본 URL 설정
      ],
    }))
  );
  return [...staticPages, ...albumsMap];
}
