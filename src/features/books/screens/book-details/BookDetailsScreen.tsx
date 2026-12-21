import { ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../../app/navigationTypes';
import { useBookDetailsQuery, useBookEditionQuery } from '../../queries';
import { EmptyState, ErrorState, LoadingState } from '../../../../components';
import {
  BookDetailsHeader,
  DetailsSection,
  EditionDetails,
} from '../../components';
import { formatAuthors, formatListPreview } from '../../utils';
import { useSlowRequest } from '../../hooks/useSlowRequest';
import { RequestTimeoutError } from '../../utils/fetchWithTimeout';
import { colors } from '../../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

export function BookDetailsScreen({ route }: Props) {
  const { workId, authors } = route.params;

  const {
    data: book,
    isPending,
    isPaused,
    isFetching,
    isError,
    error,
    refetch,
  } = useBookDetailsQuery(workId);
  const {
    data: edition,
    isPending: isEditionPending,
    isPaused: isEditionPaused,
    isError: isEditionError,
  } = useBookEditionQuery(workId);
  const isSlowWorkRequest = useSlowRequest(isPending && isFetching);
  const isEditionLoading = isEditionPending && !isEditionPaused;
  const isSlowEditionRequest = useSlowRequest(isEditionLoading);

  const authorsText = formatAuthors(authors);

  if (isPaused && isPending) {
    return (
      <EmptyState message="You're offline. These details aren't cached." />
    );
  }

  if (isPending) {
    return (
      <LoadingState
        message={isSlowWorkRequest ? 'Still loading...' : undefined}
      />
    );
  }

  if (isError && !book) {
    return (
      <ErrorState
        message={
          error instanceof RequestTimeoutError
            ? 'The request took too long.'
            : 'Unable to load book details.'
        }
        onRetry={() => refetch()}
      />
    );
  }

  if (!book) {
    return <EmptyState message="Book details not available." />;
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <BookDetailsHeader
        coverUrl={book.coverUrl}
        title={book.title}
        authors={authorsText}
        publishedDate={edition?.publishDate ?? book.firstPublishDate}
      />

      <EditionDetails
        publishers={edition?.publishers ?? []}
        publishedDate={edition?.publishDate ?? book.firstPublishDate}
        numberOfPages={edition?.numberOfPages}
        isLoading={isEditionLoading}
        isError={!edition && (isEditionError || isEditionPaused)}
        isSlowLoading={isSlowEditionRequest}
      />

      {book.description && (
        <DetailsSection title="Description" body={book.description} />
      )}

      {book.subjects.length > 0 && (
        <DetailsSection
          title="Subjects"
          body={formatListPreview(book.subjects, 10)}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.surface,
  },
  contentContainer: {
    flexGrow: 1,
  },
});
