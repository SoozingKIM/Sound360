'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import { useEffect, useState } from 'react';

export function usePagination(defaultPage = 1) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = +(searchParams.get('page') || `${defaultPage}`);

  const [page, setPage] = useState(currentPage);

  const updateUrl = (newPage: number) => {
    router.push(`?page=${newPage}`, { scroll: false }); // URL 상태 업데이트
  };

  // URL 변경 시 상태 동기화
  useEffect(() => {
    setPage(currentPage); // URL 변경 시 내부 상태 업데이트
  }, [currentPage]);

  return { page, setPage: updateUrl };
}
