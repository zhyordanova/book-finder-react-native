export interface Book {
  id: string;
  title: string;
  authors: string[];
  firstPublishYear?: number;
  coverUrl?: string;
  editionId?: string;
}

export interface BookSearchResult {
  books: Book[];
  total: number;
}
