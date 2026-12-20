import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useMemo, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { colors, radii, spacing } from '../../../theme';

import { RootStackParamList } from '../../../app/navigationTypes';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useBookSearchQuery } from '../queries/useBookSearchQuery';
import { BookListItem } from '../components/BookListItem';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSearch'>;

export function BookSearchScreen({ navigation }: Props) {
  const [searchText, setSearchText] = useState('');

  const normalizeSearch = searchText.trim();

  const debouncedSearch = useDebouncedValue(normalizeSearch, 400);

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

  const hasSearch = debouncedSearch.length >= 2;
  const isWaitingForDebounce = normalizeSearch !== debouncedSearch;

  const showResults = hasSearch && !isWaitingForDebounce;

  const renderContent = () => {
    if (!showResults) {
      return <Text style={styles.message}>Search for your next book!</Text>;
    }

    if (isPending) {
      return <ActivityIndicator size="large" />;
    }

    if (isError && books.length === 0) {
      return (
        <Text style={styles.error} onPress={() => refetch}>
          Something went wrong. Tap to retry.
        </Text>
      );
    }

    if (books.length === 0) {
      return <Text style={styles.message}>No books found.</Text>;
    }

    return (
      <FlatList
        data={books}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <BookListItem
            book={item}
            onPress={() =>
              navigation.navigate('BookDetails', {
                workId: item.id,
              })
            }
          />
        )}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        keyboardShouldPersistTaps="handled"
      />
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search books by title or author..."
        autoCorrect={false}
        style={styles.input}
      />

      <View style={styles.content}>{renderContent()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
    marginTop: spacing.md,
  },
  message: {
    textAlign: 'center',
    marginTop: spacing.lg,
    color: colors.error,
  },
  error: {
    textAlign: 'center',
    marginTop: spacing.lg,
    color: colors.error,
  },
});
