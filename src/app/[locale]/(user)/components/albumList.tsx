// interface AlbumListProps {
//   albums: album[];
// }

import Album from './albumInfo';

export default function AlbumList({ albums, isLoaded }) {
  return (
    <>
      <div className='h-full w-full grid grid-cols-2 2xl:grid-cols-6 lg:grid-cols-5 sm:grid-cols-3 lg:px-0 md:px-10 px-0 lg:gap-x-[15px] 2md:gap-x-[0px] gap-x-[0px] lg:gap-y-[45px] sm:gap-y-[25px] gap-y-0 md:mt-[110px] mt-[80px]'>
        {albums.map((album) => (
          <Album key={album.album_upc} content={album} isLoaded={isLoaded} />
        ))}
      </div>
    </>
  );
}
