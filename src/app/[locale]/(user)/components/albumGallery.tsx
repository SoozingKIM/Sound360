'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePagination } from '@/hooks/usePagination';
import PageBtn from './pageBtn';
import AlbumList from './albumList';
import { getAlbums } from '@/lib/album';

type Album = {
  id: string;
  album_title: string;
  artist_name: string;
  image_path: string;
  release_date: string;
  display_order: number | null;
};

export default function AlbumGallery() {
  const ELEMENT_NUM = 30;

  const { page } = usePagination();

  const [loaded, setIsLoaded] = useState(false);
  const [albums, setAlbums] = useState<Album[]>(
    Array.from({ length: 30 }, (_, index) => ({
      id: index.toString(),
      album_title: `Wait... loading...`,
      artist_name: 'loading...',
      image_path: '/',
      release_date: '',
      display_order: 0,
    }))
  );

  const [totalAlbums, setTotalAlbums] = useState(0);
  const [pageSize, setPageSize] = useState(0);

  const fetchAlbums = useCallback(async () => {
    setIsLoaded(false); // 로딩 시작
    try {
      const { albumList, totalCount } = await getAlbums(
        (page - 1) * ELEMENT_NUM,
        ELEMENT_NUM
      );
      setAlbums(albumList); // 데이터 저장
      setTotalAlbums(+totalCount); // 전체 앨범 수 저장
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setIsLoaded(true); // 로딩 종료
    }
  }, [page, ELEMENT_NUM]);

  useEffect(() => {
    fetchAlbums();
    console.log('albums', albums);
  }, [fetchAlbums, page]);

  useEffect(() => {
    setPageSize(Math.ceil(totalAlbums / ELEMENT_NUM));
  }, [totalAlbums, ELEMENT_NUM]);

  return (
    <div className='h-auto w-full flex justify-center items-center lg:px-[50px] md:px-[30px] px-[20px]'>
      <div className='h-auto w-full flex flex-col justify-between items-center max-w-[1400px] min-h-screen'>
        <div className='h-auto w-full'>
          <AlbumList albums={albums} isLoaded={loaded} />
        </div>
        <div className='flex justify-center mt-32 mb-14'>
          {loaded ? (
            <PageBtn pageSize={pageSize} />
          ) : (
            <div className='h-screen'></div>
          )}
        </div>
      </div>
    </div>
  );
}
