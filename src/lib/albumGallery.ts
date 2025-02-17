export async function getD1(start: number, limit: number) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const res = await fetch(
    `${baseUrl}/api/cloudflare?_start=${start}&_limit=${limit}`
  );
  const albums = await res.json();

  // const totalAlbums = +(res.headers.get('X-Total-Count') || '0');
  //
  // console.log(albums.results);
  if (!res.ok) {
    throw new Error('Failed to fetch D1 files');
  }

  return { albums: albums.results, totalAlbums: 41 };
}

export async function getD1Detail(upc: string | number) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/cloudflare/${upc}`);
  const album = await res.json();
  console.log(album.results[0]);
  if (!res.ok) {
    throw new Error('Failed to fetch album detail');
  }
  return { album: album.results[0] };
}
