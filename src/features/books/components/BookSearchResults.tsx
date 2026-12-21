import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { EmptyState, ErrorState, LoadingState } from '../../../components';
import { colors, spacing } from '../../../theme';
import { Book } from '../types/book';
import { BookList } from './BookList';

interface BookSearchResultsProps {
  submittedQuery: string;
  isPending: boolean;
  isPaused: boolean;
  isFetching: boolean;
  isRefetching: boolean;
  isSlowLoading: boolean;
  isError: boolean;
  isTimeout: boolean;
  books: Book[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onFetchNextPage: () => void;
  onRetry: () => void;
  onBookPress: (book: Book) => void;
}

export function BookSearchResults({
  submittedQuery,
  isPending,
  isPaused,
  isFetching,
  isRefetching,
  isSlowLoading,
  isError,
  isTimeout,
  books,
  hasNextPage,
  isFetchingNextPage,
  onFetchNextPage,
  onRetry,
  onBookPress,
}: BookSearchResultsProps) {
  if (!submittedQuery) {
    return <EmptyState message="Search for your next book!" />;
  }

  if (isPaused && isPending) {
    return (
      <EmptyState message="You're offline. Try a previously loaded search." />
    );
  }

  if (isPending || (isFetching && books.length === 0)) {
    return (
      <LoadingState message={isSlowLoading ? 'Still loading...' : undefined} />
    );
  }

  if (isError && books.length === 0) {
    return (
      <ErrorState
        message={
          isTimeout ? 'The request took too long.' : 'Could not load books.'
        }
        onRetry={onRetry}
      />
    );
  }

  if (books.length === 0) {
    return <EmptyState message="No books found." />;
  }

  return (
    <View style={styles.container}>
      {isRefetching && (
        <View style={styles.refetchIndicator}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      )}
      <BookList
        books={books}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onFetchNextPage={onFetchNextPage}
        onBookPress={onBookPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  refetchIndicator: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    zIndex: 1,
  },
});
