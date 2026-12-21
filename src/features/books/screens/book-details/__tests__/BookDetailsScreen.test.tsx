import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import { getBookEdition } from '../../../api/booksApi';
import { bookQueryKeys } from '../../../queries/bookQueryKeys';
import { BookDetailsScreen } from '../BookDetailsScreen';

jest.mock('../../../api/booksApi');

const workId = '/works/OL1W';

function renderDetailsScreen(queryClient: QueryClient) {
  queryClient.setQueryData(bookQueryKeys.details(workId), {
    id: workId,
    title: 'The Hobbit',
    description: 'A story about a hobbit.',
    subjects: [],
  });
  const navigation = {} as React.ComponentProps<
    typeof BookDetailsScreen
  >['navigation'];

  return render(
    <QueryClientProvider client={queryClient}>
      <BookDetailsScreen
        navigation={navigation}
        route={{
          key: 'BookDetails',
          name: 'BookDetails',
          params: { workId, authors: ['J. R. R. Tolkien'] },
        }}
      />
    </QueryClientProvider>,
  );
}

describe('BookDetailsScreen', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    jest.mocked(getBookEdition).mockReset();
    queryClient = new QueryClient({
      defaultOptions: { queries: { gcTime: 0, retryDelay: 0 } },
    });
  });

  it('renders the selected work and edition metadata', async () => {
    queryClient.setQueryData(bookQueryKeys.edition(workId), {
      publishers: ['George Allen & Unwin'],
      publishDate: '1937',
      numberOfPages: 310,
    });

    await renderDetailsScreen(queryClient);

    expect(screen.getByText('The Hobbit')).toBeOnTheScreen();
    expect(screen.getByText('A story about a hobbit.')).toBeOnTheScreen();
    expect(screen.getByText('George Allen & Unwin')).toBeOnTheScreen();
    expect(screen.getAllByText('1937').length).toBeGreaterThan(0);
    expect(screen.getByText('310')).toBeOnTheScreen();
  });

  it('keeps the work details visible when the edition request fails', async () => {
    jest.mocked(getBookEdition).mockRejectedValue(new Error('Edition failed'));

    await renderDetailsScreen(queryClient);

    expect(await screen.findAllByText('Unavailable')).not.toHaveLength(0);
    expect(screen.getByText('The Hobbit')).toBeOnTheScreen();
    expect(screen.getByText('A story about a hobbit.')).toBeOnTheScreen();
  });
});
