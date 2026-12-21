import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { searchBooks } from '../../../api/booksApi';
import { BookSearchScreen } from '../BookSearchScreen';

jest.mock('../../../api/booksApi');

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

const mockSearchBooks = jest.mocked(searchBooks);

function renderSearchScreen() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { gcTime: 0, retryDelay: 0 } },
  });
  const navigation = {} as React.ComponentProps<
    typeof BookSearchScreen
  >['navigation'];

  return render(
    <QueryClientProvider client={queryClient}>
      <BookSearchScreen
        navigation={navigation}
        route={{ key: 'BookSearch', name: 'BookSearch', params: undefined }}
      />
    </QueryClientProvider>,
  );
}

async function submitSearch() {
  await fireEvent.changeText(
    screen.getByLabelText('Search books'),
    '  hobbit  ',
  );
  expect(mockSearchBooks).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: 'Search' }));
}

describe('BookSearchScreen', () => {
  beforeEach(() => {
    mockSearchBooks.mockReset();
  });

  it('renders the search prompt, input, and button', async () => {
    await renderSearchScreen();

    expect(screen.getByText('Search for your next book!')).toBeOnTheScreen();
    expect(
      screen.getByPlaceholderText('Search books by title or author...'),
    ).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Search' })).toBeOnTheScreen();
  });

  it('submits the trimmed query and shows feedback for a slow request', async () => {
    jest.useFakeTimers();
    mockSearchBooks.mockImplementation(() => new Promise(() => {}));
    try {
      await renderSearchScreen();
      await submitSearch();

      expect(mockSearchBooks).toHaveBeenCalledWith(
        expect.objectContaining({ query: 'hobbit', page: 1 }),
      );
      expect(screen.queryByText('Still loading...')).toBeNull();

      await act(() => jest.advanceTimersByTime(3_000));

      expect(screen.getByText('Still loading...')).toBeOnTheScreen();
    } finally {
      jest.useRealTimers();
    }
  });

  it.each(['', '   '])(
    'clears results when the search input becomes %j',
    async clearedText => {
      mockSearchBooks.mockResolvedValue({
        books: [{ id: '/works/OL1W', title: 'The Hobbit', authors: [] }],
        total: 1,
      });
      await renderSearchScreen();
      await submitSearch();
      expect(await screen.findByText('The Hobbit')).toBeOnTheScreen();

      const input = screen.getByLabelText('Search books');
      await fireEvent.changeText(input, 'ho');
      expect(screen.getByText('The Hobbit')).toBeOnTheScreen();

      await fireEvent.changeText(input, clearedText);
      expect(screen.getByText('Search for your next book!')).toBeOnTheScreen();
      expect(screen.queryByText('The Hobbit')).toBeNull();
      expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();

      await fireEvent.changeText(input, 'hobbit');
      expect(screen.getByText('Search for your next book!')).toBeOnTheScreen();
      expect(mockSearchBooks).toHaveBeenCalledTimes(1);
    },
  );

  it('shows an error and fetches results when Retry is pressed', async () => {
    mockSearchBooks.mockRejectedValue(new Error('Search failed'));
    await renderSearchScreen();
    await submitSearch();

    expect(await screen.findByText(/Could not load books/)).toBeOnTheScreen();
    const callsBeforeRetry = mockSearchBooks.mock.calls.length;
    mockSearchBooks.mockResolvedValue({
      books: [{ id: '/works/OL1W', title: 'The Hobbit', authors: [] }],
      total: 1,
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('The Hobbit')).toBeOnTheScreen();
    expect(mockSearchBooks).toHaveBeenCalledTimes(callsBeforeRetry + 1);
    expect(screen.queryByText(/Could not load books/)).toBeNull();
  });
});
