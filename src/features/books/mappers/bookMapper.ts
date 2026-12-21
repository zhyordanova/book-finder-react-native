import { Book, BookDetails, BookEdition } from '../types/book';
import {
  BookDetailsDTO,
  EditionsResponseDTO,
  SearchBookDTO,
} from '../types/book.dto';

function getCoverUrl(coverId?: number): string | undefined {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : undefined;
}

export function mapSearchBook(dto: SearchBookDTO): Book {
  return {
    id: dto.key,
    title: dto.title,
    authors: dto.author_name ?? [],
    firstPublishYear: dto.first_publish_year,
    coverUrl: getCoverUrl(dto.cover_i),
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
    coverUrl: getCoverUrl(dto.covers?.[0]),
    firstPublishDate: dto.first_publish_date,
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
