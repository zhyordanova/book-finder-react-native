import { useQuery } from '@tanstack/react-query';

import { bookQueryKeys } from './bookQueryKeys';
import { getBookEdition } from '../api/booksApi';
import { BOOKS_STALE_TIME_MS } from '../constants';

export function useBookEditionQuery(workId: string) {
  return useQuery({
    queryKey: bookQueryKeys.edition(workId),
    queryFn: ({ signal }) => getBookEdition(workId, signal),
    enabled: Boolean(workId),
    staleTime: BOOKS_STALE_TIME_MS,
    retry: 1,
  });
}
