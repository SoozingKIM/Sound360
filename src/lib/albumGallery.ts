const URL = 'https://jsonplaceholder.typicode.com';

export async function getAlbums() {
  try {
    const res = await fetch(`${URL}/photos`);
    const photos = res.json();
    return photos;
  } catch (error: unknown) {
    return error;
  }
}

export async function getAlbumDetail(id: string | number) {
  const res = await fetch(`${URL}/photos/${id}`);
  const data = await res.json();
  return data;
}
