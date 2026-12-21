import {
  mapBookDetails,
  mapBookEdition,
  mapSearchBook,
} from '../mappers/bookMapper';
import { BookDetails, BookEdition, BookSearchResult } from '../types/book';
import {
  BookDetailsDTO,
  EditionsResponseDTO,
  SearchBooksResponseDTO,
} from '../types/book.dto';
import { BOOKS_PAGE_SIZE } from '../constants';
import { fetchWithTimeout } from '../utils/fetchWithTimeout';

const BASE_URL = 'https://openlibrary.org';

interface SearchBooksParams {
  query: string;
  page: number;
  signal?: AbortSignal;
}

export async function searchBooks({
  query,
  page,
  signal,
}: SearchBooksParams): Promise<BookSearchResult> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(BOOKS_PAGE_SIZE),
  });

  const response = await fetchWithTimeout(
    `${BASE_URL}/search.json?${params.toString()}`,
    signal,
  );

  if (response.status === 422) {
    return {
      books: [],
      total: 0,
    };
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch books: ${response.status}`);
  }

  const data = (await response.json()) as SearchBooksResponseDTO;

  return {
    books: data.docs.map(mapSearchBook),
    total: data.num_found,
  };
}

export async function getBookDetails(
  workId: string,
  signal?: AbortSignal,
): Promise<BookDetails> {
  const workResponse = await fetchWithTimeout(
    `https://openlibrary.org${workId}.json`,
    signal,
  );

  if (!workResponse.ok) {
    throw new Error(`Failed to fetch book details: ${workResponse.status}`);
  }

  const data = (await workResponse.json()) as BookDetailsDTO;
  return mapBookDetails(data);
}

export async function getBookEdition(
  workId: string,
  signal?: AbortSignal,
): Promise<BookEdition> {
  const response = await fetchWithTimeout(
    `https://openlibrary.org${workId}/editions.json?limit=1`,
    signal,
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch editions: ${response.status}`);
  }

  const data = (await response.json()) as EditionsResponseDTO;
  return mapBookEdition(data.entries[0]);
}
