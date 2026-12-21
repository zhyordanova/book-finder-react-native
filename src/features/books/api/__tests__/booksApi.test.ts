import { searchBooks } from '../booksApi';

describe('searchBooks', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('maps a successful search response', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        num_found: 1,
        docs: [{ key: '/works/OL1W', title: 'The Hobbit' }],
      }),
    } as unknown as Response);

    await expect(searchBooks({ query: 'hobbit', page: 1 })).resolves.toEqual({
      books: [
        {
          id: '/works/OL1W',
          title: 'The Hobbit',
          authors: [],
          firstPublishYear: undefined,
          coverUrl: undefined,
          editionId: undefined,
        },
      ],
      total: 1,
    });
  });

  it('treats 422 as an empty result', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 422,
    } as unknown as Response);

    await expect(searchBooks({ query: 'the', page: 1 })).resolves.toEqual({
      books: [],
      total: 0,
    });
  });

  it('throws for other unsuccessful responses', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as unknown as Response);

    await expect(searchBooks({ query: 'hobbit', page: 1 })).rejects.toThrow(
      'Failed to fetch books: 500',
    );
  });
});
