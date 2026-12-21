import { Book, BookDetails, BookEdition } from '../types/book';
import {
  BookDetailsDTO,
  EditionsResponseDTO,
  SearchBookDTO,
} from '../types/book.dto';

export function mapSearchBook(dto: SearchBookDTO): Book {
  return {
    id: dto.key,
    title: dto.title,
    authors: dto.author_name ?? [],
    firstPublishYear: dto.first_publish_year,
    coverUrl: dto.cover_i
      ? `https://covers.openlibrary.org/b/id/${dto.cover_i}-M.jpg`
      : undefined,
    editionId: dto.edition_key?.[0],
  };
}

export function mapBookDetails(dto: BookDetailsDTO): BookDetails {
  const description =
    typeof dto.description === 'string'
      ? dto.description
      : dto.description?.value;

  return {
    id: dto.key,
    title: dto.title,
    description,
    coverUrl: dto.covers?.[0]
      ? `https://covers.openlibrary.org/b/id/${dto.covers[0]}-L.jpg`
      : undefined,
    firstPublishDate: dto.first_published_date,
    subjects: dto.subjects ?? [],
  };
}

export function mapBookEdition(
  dto?: EditionsResponseDTO['entries'][number],
): BookEdition {
  return {
    publishers: dto?.publishers ?? [],
    publishDate: dto?.publish_date,
    numberOfPages: dto?.number_of_pages,
  };
}
