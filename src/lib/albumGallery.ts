const URL = 'https://jsonplaceholder.typicode.com';

export async function getAlbums(page: number, perPage: number) {
  try {
    const res = await fetch(`${URL}/photos?_start=${page}&_limit=${perPage}`);
    const photos = await res.json();
    const totalAlbums = +(res.headers.get('X-Total-Count') || '0');
    console.log(photos);
    return { photos, totalAlbums };
  } catch (error: unknown) {
    return error;
  }
}

export async function getAlbumDetail(id: string | number) {
  const res = await fetch(`${URL}/photos/${id}`);
  const data = await res.json();
  return data;
}

// export async function getR2() {
//   const res = await fetch(`http://localhost:3000/api/cloudflare`, {});
//   const photos = await res.json();
//   const totalAlbums = +(res.headers.get('X-Total-Count') || '0');
//   console.log(photos);
//   if (!res.ok) {
//     throw new Error('Failed to fetch R2 files');
//   }

//   return { photos, totalAlbums };
// }

export async function getD1(start: number, limit: number) {
  const res = await fetch(
    `http://localhost:3000/api/cloudflare?_start=${start}&_limit=${limit}`
  );
  const albums = await res.json();

  // const totalAlbums = +(res.headers.get('X-Total-Count') || '0');
  //
  console.log(albums.results);
  if (!res.ok) {
    throw new Error('Failed to fetch D1 files');
  }

  return { albums: albums.results, totalAlbums: 41 };
}

export async function getD1Detail(upc: string | number) {
  const res = await fetch(`http://localhost:3000/api/cloudflare/${upc}`);
  const album = await res.json();
  console.log(album.results[0]);
  if (!res.ok) {
    throw new Error('Failed to fetch album detail');
  }
  return { album: album.results[0] };
}

// https://jsonplaceholder.typicode.com/photos?_start=${page}&_limit=${perPage}
