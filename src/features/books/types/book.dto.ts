export interface SearchBookDTO {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_key?: string[];
}

export interface SearchBooksResponseDTO {
  num_found: number;
  docs: SearchBookDTO[];
}

export interface BookDetailsDTO {
  key: string;
  title: string;
  description?: string | { type?: string; value: string };
  covers?: number[];
  first_published_date?: string;
  subjects?: string[];
  authors?: {
    author: {
      key: string;
    };
  }[];
}

export interface EditionsResponseDTO {
  entries: Array<{
    publishers?: string[];
    publish_date?: string;
    number_of_pages?: number;
  }>;
}
