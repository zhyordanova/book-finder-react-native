import { FlatList } from 'react-native';

import { Book } from '../types/book';
import { BookListItem } from './BookListItem';

interface BookListProps {
  books: Book[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onFetchNextPage: () => void;
  onBookPress: (book: Book) => void;
}

export function BookList({
  books,
  hasNextPage,
  isFetchingNextPage,
  onFetchNextPage,
  onBookPress,
}: BookListProps) {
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
