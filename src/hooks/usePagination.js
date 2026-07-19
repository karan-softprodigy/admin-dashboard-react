import { useMemo, useState } from 'react';

export function usePagination(items, pageSize = 8) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, currentPage, pageSize]);

  return {
    pageItems,
    currentPage,
    totalPages,
    nextPage: () => setPage((p) => Math.min(totalPages, p + 1)),
    previousPage: () => setPage((p) => Math.max(1, p - 1)),
    goToPage: setPage
  };
}
