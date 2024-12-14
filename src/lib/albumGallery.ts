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

// export async function getAlbumDetail(params: type) {}
