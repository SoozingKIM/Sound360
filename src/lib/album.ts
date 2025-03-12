export async function getAlbums(start: number, limit: number) {
  const res = await fetch(`/api/album?offset=${start}&limit=${limit}`);
  const totalCount = res.headers.get('X-Total-Count') ?? 0;
  const albumList = await res.json();
  return { albumList, totalCount };
}

export async function getAlbum(id: string) {
  const res = await fetch(`https://sound360music.com/api/album/${id}`);
  const album = await res.json();
  console.log('album', album);
  return { album: album[0] };
}
