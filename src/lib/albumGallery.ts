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

// https://jsonplaceholder.typicode.com/photos?_start=${page}&_limit=${perPage}
