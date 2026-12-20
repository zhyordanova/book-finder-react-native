import { Book } from '../types/book';
import { SearchBookDTO } from '../types/book.dto';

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
