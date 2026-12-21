import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../../../theme';
import { BookCover } from './BookCover';

interface BookDetailsHeaderProps {
  coverUrl?: string;
  title: string;
  authors: string;
  publishedDate?: string;
}

export function BookDetailsHeader({
  coverUrl,
  title,
  authors,
  publishedDate,
}: BookDetailsHeaderProps) {
  return (
    <View style={styles.header}>
      <BookCover uri={coverUrl} width={150} height={206} />

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>By {authors}</Text>
        {publishedDate && <Text style={styles.subtitle}>{publishedDate}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  title: {
    ...typography.pageTitle,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
