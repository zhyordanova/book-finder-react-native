import { useInfiniteQuery } from '@tanstack/react-query';

import { bookQueryKeys } from './bookQueryKeys';
import { searchBooks } from '../api/booksApi';

export const MIN_SEARCH_LENGTH = 3;

export function useBookSearchQuery(query: string) {
  return useInfiniteQuery({
    queryKey: bookQueryKeys.search(query),
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      searchBooks({
        query,
        page: pageParam,
        signal,
      }),

    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (total, page) => total + page.books.length,
        0,
      );

      return loadedCount < lastPage.total ? allPages.length + 1 : undefined;
    },

    enabled: query.trim().length >= MIN_SEARCH_LENGTH,
    staleTime: 5 * 60 * 1000,
  });
}
