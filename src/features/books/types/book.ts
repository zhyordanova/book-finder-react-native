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

export interface BookDetails {
  id: string;
  title: string;
  description?: string;
  coverUrl?: string;
  firstPublishDate?: string;
  subjects: string[];
}

export interface BookEdition {
  publishers: string[];
  publishDate?: string;
  numberOfPages?: number;
}
