import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../../theme';

import { Book } from '../types/book';
import { formatAuthors } from '../utils/formatAuthors';
import { BookCover } from './BookCover';

interface Props {
  book: Book;
  onPress: () => void;
}

export function BookListItem({ book, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <BookCover uri={book.coverUrl} />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>

        <Text style={styles.subtitle} numberOfLines={2}>
          {formatAuthors(book.authors)}
        </Text>

        {book.firstPublishYear && (
          <Text style={styles.year}>{book.firstPublishYear}</Text>
        )}
      </View>

        <Text style={styles.chevron} accessibilityElementsHidden>
          ›
        </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  title: {
    ...typography.button,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    ...typography.body,
    color: colors.textSecondary,
  },
  year: {
    marginTop: spacing.xs,
    ...typography.caption,
    color: colors.textSecondary,
  },
  chevron: {
    alignSelf: 'center',
    marginLeft: spacing.sm,
    paddingRight: spacing.md,
    ...typography.pageTitle,
    color: colors.textSecondary,
  },
});
