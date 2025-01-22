// interface AlbumListProps {
//   albums: album[];
// }

import Album from './albumInfo';

export default function AlbumList({ albums, isLoaded }) {
  return (
    <>
      {albums.map((album) => (
        <Album content={album} isLoaded={isLoaded} />
      ))}
    </>
  );
}
