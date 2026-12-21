import { useQuery } from '@tanstack/react-query';

import { bookQueryKeys } from './bookQueryKeys';
import { getBookDetails } from '../api/booksApi';
import { BOOKS_STALE_TIME_MS } from '../constants';

export function useBookDetailsQuery(workId: string) {
  return useQuery({
    queryKey: bookQueryKeys.details(workId),
    queryFn: ({ signal }) => getBookDetails(workId, signal),
    enabled: Boolean(workId),
    staleTime: BOOKS_STALE_TIME_MS,
    retry: 1,
  });
}
