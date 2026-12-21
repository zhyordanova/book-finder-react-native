import { mapBookDetails, mapBookEdition, mapSearchBook } from '../bookMapper';

describe('book mappers', () => {
  it('maps search book and cover URL', () => {
    expect(
      mapSearchBook({
        key: '/works/OL1W',
        title: 'The Hobbit',
        author_name: ['J. R. R. Tolkien'],
        cover_i: 123,
      }),
    ).toEqual({
      id: '/works/OL1W',
      title: 'The Hobbit',
      authors: ['J. R. R. Tolkien'],
      firstPublishYear: undefined,
      coverUrl: 'https://covers.openlibrary.org/b/id/123-M.jpg',
      editionId: undefined,
    });
  });

  it('uses safe defaults for missing search fields', () => {
    expect(mapSearchBook({ key: '/works/OL2W', title: 'Untitled' })).toEqual({
      id: '/works/OL2W',
      title: 'Untitled',
      authors: [],
      firstPublishYear: undefined,
      coverUrl: undefined,
      editionId: undefined,
    });
  });

  it('maps object description and edition fields', () => {
    expect(
      mapBookDetails({
        key: '/works/OL1W',
        title: 'The Hobbit',
        description: { value: 'A description' },
        covers: [123],
        first_publish_date: 'September 21, 1937',
      }),
    ).toMatchObject({
      description: 'A description',
      coverUrl: 'https://covers.openlibrary.org/b/id/123-M.jpg',
      firstPublishDate: 'September 21, 1937',
    });

    expect(mapBookEdition()).toEqual({
      publishers: [],
      publishDate: undefined,
      numberOfPages: undefined,
    });
  });
});
