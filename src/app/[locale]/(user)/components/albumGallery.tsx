'use client';

import { getD1 } from '@/lib/albumGallery';
import { useCallback, useEffect, useState } from 'react';

import { usePagination } from '@/hooks/usePagination';
import PageBtn from './pageBtn';
import AlbumList from './albumList';

export default function AlbumGallery() {
  const elementNum = 30;

  const { page } = usePagination();
  const [loaded, setIsLoaded] = useState(false);
  const [albums, setAlbums] = useState([]);
  const [totalAlbums, setTotalAlbums] = useState(0);
  const [pageSize, setPageSize] = useState(0);

  const fetchAlbums = useCallback(async () => {
    setIsLoaded(false); // 로딩 시작
    try {
      const { albums, totalAlbums } = await getD1(
        (page - 1) * elementNum,
        elementNum
      );
      // (page - 1) * elementNum,
      // elementNum

      // const { photos, totalAlbums } = await getAlbums(
      //   (page - 1) * elementNum,
      //   elementNum
      // ); // API 호출
      setAlbums(albums); // 데이터 저장
      setTotalAlbums(totalAlbums); // 전체 앨범 수 저장
      console.log('albums', totalAlbums);
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setIsLoaded(true); // 로딩 종료
    }
  }, [page, elementNum]);
  // [page, elementNum]);

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums, page]);

  useEffect(() => {
    setPageSize(Math.ceil(totalAlbums / elementNum));
  }, [totalAlbums, elementNum]);

  return (
    <div className='h-auto w-auto flex justify-start items-start lg:px-[50px] md:px-[30px] px-[20px]'>
      <div className='h-auto flex flex-col justify-between items-center max-w-[1400px] min-h-screen'>
        <div className='h-auto '>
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
