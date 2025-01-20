'use client';

import { getAlbums } from '@/lib/albumGallery';
import { useCallback, useEffect, useState } from 'react';

import PageBtn from './pageBtn';
import { usePagination } from '@/hooks/usePagination';
import AlbumList from './albumList';

export default function AlbumGalleryTest() {
  const elementNum = 30;
  const { page } = usePagination();
  const [loading, setIsLoading] = useState(false);

  const [albums, setAlbums] = useState([]);
  const [totalAlbums, setTotalAlbums] = useState(0);
  const [pageSize, setPageSize] = useState(0);

  const fetchAlbums = useCallback(async () => {
    setIsLoading(true); // 로딩 시작
    try {
      const { photos, totalAlbums } = await getAlbums(
        (page - 1) * elementNum,
        elementNum
      ); // API 호출
      console.log(photos, totalAlbums);

      setAlbums(photos); // 데이터 저장
      setTotalAlbums(totalAlbums); // 전체 앨범 수 저장
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setIsLoading(false); // 로딩 종료
    }
  }, [page, elementNum]);

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums, page]);

  useEffect(() => {
    setPageSize(Math.ceil(totalAlbums / elementNum));
  }, [totalAlbums, elementNum]);

  return (
    <div className='h-full w-screen flex justify-center px-[50px]'>
      <div className='max-w-[1400px] bg-black '>
        <div className='grid grid-cols-2 2xl:grid-cols-6  min-[1024px]:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 gap-x-[23px] gap-y-[60px]'>
          {loading ? <p>Loading...</p> : <AlbumList albums={albums} />}
        </div>
        <div className='flex justify-center mt-32 mb-20'>
          <PageBtn pageSize={pageSize} />
        </div>
      </div>
    </div>
  );
}
