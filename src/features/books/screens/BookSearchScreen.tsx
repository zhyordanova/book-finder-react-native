import { StyleSheet, TextInput, View } from 'react-native';
import { useMemo, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  borderWidths,
  colors,
  radii,
  spacing,
  typography,
} from '../../../theme';

import { RootStackParamList } from '../../../app/navigationTypes';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import {
  MIN_SEARCH_LENGTH,
  useBookSearchQuery,
} from '../queries/useBookSearchQuery';
import { BookSearchResults } from '../components/BookSearchResults';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSearch'>;

export function BookSearchScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');

  const normalizeSearch = searchText.trim();

  const [debouncedSearch, setDebouncedSearch] = useDebouncedValue(
    normalizeSearch,
    400,
  );

  const {
    data,
    isPending,
    isError,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    refetch,
  } = useBookSearchQuery(debouncedSearch);

  const books = useMemo(
    () => data?.pages.flatMap(page => page.books) ?? [],
    [data],
  );

  const hasSearch = debouncedSearch.length >= MIN_SEARCH_LENGTH;
  const isWaitingForDebounce = normalizeSearch !== debouncedSearch;

  const showResults = hasSearch && !isWaitingForDebounce;

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom + spacing.md }]}
    >
      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search books by title or author..."
        placeholderTextColor={colors.placeholder}
        accessibilityLabel="Search books"
        returnKeyType="search"
        onSubmitEditing={() => setDebouncedSearch(normalizeSearch)}
        autoCorrect={false}
        style={styles.input}
      />

      <View style={styles.content}>
        <BookSearchResults
          showResults={showResults}
          isPending={isPending}
          isError={isError}
          books={books}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          onFetchNextPage={() => fetchNextPage()}
          onRetry={() => refetch()}
          onBookPress={book =>
            navigation.navigate('BookDetails', { workId: book.id })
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
  input: {
    ...typography.body,
    borderWidth: borderWidths.hairline,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
    marginTop: spacing.md,
  },
});
