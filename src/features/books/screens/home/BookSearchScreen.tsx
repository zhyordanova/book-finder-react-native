import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  borderWidths,
  colors,
  radii,
  spacing,
  typography,
} from '../../../../theme';

import { RootStackParamList } from '../../../../app/navigationTypes';
import { MIN_SEARCH_LENGTH } from '../../constants';
import { useBookSearchQuery } from '../../queries';
import { BookSearchResults } from '../../components';
import { Button } from '../../../../components';
import { useSlowRequest } from '../../hooks/useSlowRequest';
import { RequestTimeoutError } from '../../utils/fetchWithTimeout';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSearch'>;

export function BookSearchScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');

  const normalizeSearch = searchText.trim();

  const {
    data,
    isPending,
    isPaused,
    isFetching,
    isRefetching,
    isError,
    error,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    refetch,
  } = useBookSearchQuery(submittedSearch);
  const isSlowRequest = useSlowRequest(Boolean(submittedSearch) && isFetching);

  const books = data?.pages.flatMap(page => page.books) ?? [];

  const canSubmit = normalizeSearch.length >= MIN_SEARCH_LENGTH;

  const changeSearchText = (text: string) => {
    setSearchText(text);
    if (!text.trim()) {
      setSubmittedSearch('');
    }
  };

  const submitSearch = () => {
    if (!canSubmit) {
      return;
    }

    if (normalizeSearch === submittedSearch) {
      if (!isFetching) {
        refetch();
      }
      return;
    }

    setSubmittedSearch(normalizeSearch);
  };

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom + spacing.md }]}
    >
      <View style={styles.searchRow}>
        <TextInput
          value={searchText}
          onChangeText={changeSearchText}
          placeholder="Search books by title or author..."
          placeholderTextColor={colors.placeholder}
          accessibilityLabel="Search books"
          returnKeyType="search"
          onSubmitEditing={submitSearch}
          autoCorrect={false}
          style={styles.input}
        />
        <View style={styles.searchButtonContainer}>
          <Button label="Search" disabled={!canSubmit} onPress={submitSearch} />
        </View>
      </View>

      <View style={styles.content}>
        <BookSearchResults
          submittedQuery={submittedSearch}
          isPending={isPending}
          isPaused={isPaused}
          isFetching={isFetching}
          isRefetching={isRefetching}
          isSlowLoading={isSlowRequest}
          isError={isError}
          isTimeout={error instanceof RequestTimeoutError}
          books={books}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onFetchNextPage={fetchNextPage}
          onRetry={() => refetch()}
          onBookPress={book =>
            navigation.navigate('BookDetails', {
              workId: book.id,
              authors: book.authors,
            })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    ...typography.body,
    flex: 1,
    borderWidth: borderWidths.hairline,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
  },
  searchButtonContainer: {
    marginLeft: spacing.sm,
  },
  content: {
    flex: 1,
    marginTop: spacing.md,
  },
});
