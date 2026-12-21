import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { EmptyState, ErrorState, LoadingState } from '../../../components';
import { colors, spacing } from '../../../theme';
import { Book } from '../types/book';
import { BookList } from './BookList';

interface BookSearchResultsProps {
  submittedQuery: string;
  isPending: boolean;
  isFetching: boolean;
  isRefetching: boolean;
  isError: boolean;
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
  isFetching,
  isRefetching,
  isError,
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

  if (isPending || (isFetching && books.length === 0)) {
    return <LoadingState />;
  }

  if (isError && books.length === 0) {
    return <ErrorState onRetry={onRetry} />;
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
