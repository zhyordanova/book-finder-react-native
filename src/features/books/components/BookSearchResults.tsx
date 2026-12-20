import { FlatList } from 'react-native';

import { EmptyState, ErrorState, LoadingState } from '../../../components';
import { Book } from '../types/book';
import { BookListItem } from './BookListItem';

interface BookSearchResultsProps {
  showResults: boolean;
  isPending: boolean;
  isError: boolean;
  books: Book[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onFetchNextPage: () => void;
  onRetry: () => void;
  onBookPress: (book: Book) => void;
}

export function BookSearchResults({
  showResults,
  isPending,
  isError,
  books,
  hasNextPage,
  isFetchingNextPage,
  onFetchNextPage,
  onRetry,
  onBookPress,
}: BookSearchResultsProps) {
  if (!showResults) {
    return <EmptyState message="Search for your next book!" />;
  }

  if (isPending) {
    return <LoadingState />;
  }

  if (isError && books.length === 0) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (books.length === 0) {
    return <EmptyState message="No books found." />;
  }

  return (
    <FlatList
      data={books}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <BookListItem book={item} onPress={() => onBookPress(item)} />
      )}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          onFetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
      keyboardShouldPersistTaps="handled"
    />
  );
}
