import { mapSearchBook } from '../mappers/bookMapper';
import { BookSearchResult } from '../types/book';
import { SearchBooksResponseDTO } from '../types/book.dto';

const BASE_URL = 'https://openlibrary.org';
const PAGE_SIZE = 20;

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
    limit: String(PAGE_SIZE),
  });

  const response = await fetch(`${BASE_URL}/search.json?${params.toString()}`, {
    signal,
  });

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
