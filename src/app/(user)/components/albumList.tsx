// interface AlbumListProps {
//   albums: album[];
// }

import Album from './albumInfo';

export default function AlbumList({ albums, isLoaded }) {
  return (
    <>
      {albums.map((album) => (
        <Album key={album.album_upc} content={album} isLoaded={isLoaded} />
      ))}
    </>
  );
}
