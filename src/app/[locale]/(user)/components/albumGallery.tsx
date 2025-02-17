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
  const [albums, setAlbums] = useState(Array(elementNum).fill({}));
  const [totalAlbums, setTotalAlbums] = useState(0);
  const [pageSize, setPageSize] = useState(0);

  const fetchAlbums = useCallback(async () => {
    try {
      const { albums, totalAlbums } = await getD1(
        (page - 1) * elementNum,
        elementNum
      );
      setAlbums(albums);
      setTotalAlbums(totalAlbums);
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setIsLoaded(true);
    }
  }, [page, elementNum]);

  useEffect(() => {
    setIsLoaded(false);
    setAlbums(Array(elementNum).fill({}));
    fetchAlbums();
  }, [fetchAlbums, page]);

  useEffect(() => {
    setPageSize(Math.ceil(totalAlbums / elementNum));
  }, [totalAlbums, elementNum]);

  return (
    <div className='h-auto w-auto flex justify-start items-start lg:px-[50px] md:px-[30px] px-[20px]'>
      <div className='h-auto flex flex-col justify-between items-center max-w-[1400px] min-h-screen'>
        <div className='h-auto'>
          <AlbumList albums={albums} isLoaded={loaded} />
        </div>
        <div className='flex justify-center mt-32 mb-14'>
          {loaded && <PageBtn pageSize={pageSize} />}
        </div>
      </div>
    </div>
  );
}
