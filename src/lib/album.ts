export async function getAlbums(start: number, limit: number) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/album?offset=${start}&limit=${limit}`
  );
  const totalCount = res.headers.get('X-Total-Count') ?? 0;
  const albumList = await res.json();
  return { albumList, totalCount };
}

export async function getAlbum(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/album/${id}`);
  const album = await res.json();
  console.log('album', album);
  return { album: album[0] };
}
