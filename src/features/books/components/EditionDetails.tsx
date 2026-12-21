import { StyleSheet, Text, View } from 'react-native';

import { DetailRow } from '../../../components';
import { formatList } from '../utils/formatList';
import { colors, spacing, typography } from '../../../theme';

interface EditionDetailsProps {
  publishers: string[];
  publishedDate?: string;
  numberOfPages?: number;
  isLoading?: boolean;
  isError?: boolean;
  isSlowLoading?: boolean;
}

export function EditionDetails({
  publishers,
  publishedDate,
  numberOfPages,
  isLoading = false,
  isError = false,
  isSlowLoading = false,
}: EditionDetailsProps) {
  return (
    <View style={styles.editionDetails}>
      <Text style={styles.editionTitle}>Edition details</Text>
      <DetailRow
        label="Publisher"
        value={
          isLoading
            ? isSlowLoading
              ? 'Still loading...'
              : 'Loading...'
            : isError
              ? 'Unavailable'
              : formatList(publishers)
        }
      />
      <DetailRow
        label="Published"
        value={
          isLoading
            ? isSlowLoading
              ? 'Still loading...'
              : 'Loading...'
            : publishedDate ?? '—'
        }
      />
      <DetailRow
        label="Pages"
        value={
          isLoading
            ? isSlowLoading
              ? 'Still loading...'
              : 'Loading...'
            : isError
              ? 'Unavailable'
              : numberOfPages ?? '—'
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  editionDetails: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  editionTitle: {
    ...typography.sectionTitle,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
  },
});
