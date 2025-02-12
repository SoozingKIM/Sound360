'use client';

import { getAlbums, getD1, getR2 } from '@/lib/albumGallery';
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
    <div className='h-full w-screen flex justify-center lg:px-[50px] md:px-[30px] px-[20px] md:mt-[100px] mt-[80px]'>
      <div className='max-w-[1400px]'>
        <div className='grid grid-cols-2 2xl:grid-cols-6 lg:grid-cols-5 sm:grid-cols-3 lg:px-0 md:px-10 px-0 lg:gap-x-[15px] 2md:gap-x-[0px] gap-x-[0px] lg:gap-y-[45px] sm:gap-y-[25px] gap-y-0'>
          <AlbumList albums={albums} isLoaded={loaded} />
        </div>
        <div className='flex justify-center mt-32 mb-20'>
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
