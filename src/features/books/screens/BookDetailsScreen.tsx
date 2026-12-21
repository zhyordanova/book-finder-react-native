import { ScrollView, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../app/navigationTypes';
import { useBookDetailsQuery, useBookEditionQuery } from '../queries';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../../../components';
import {
  BookDetailsHeader,
  DetailsSection,
  EditionDetails,
} from '../components';
import { formatAuthors, formatListPreview } from '../utils';
import { colors } from '../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

export function BookDetailsScreen({ route }: Props) {
  const { workId, authors } = route.params;

  const {
    data: book,
    isPending,
    isError,
    refetch,
  } = useBookDetailsQuery(workId);
  const {
    data: edition,
    isPending: isEditionPending,
    isError: isEditionError,
  } = useBookEditionQuery(workId);

  const authorsText = formatAuthors(authors);

  if (isPending) {
    return <LoadingState />;
  }

  if (isError) {
    return (
      <ErrorState
        message="Unable to load book details."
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
        isLoading={isEditionPending}
        isError={isEditionError}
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
