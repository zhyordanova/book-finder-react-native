import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../../../theme';

interface DetailsSectionProps {
  title: string;
  body: string;
}

export function DetailsSection({ title, body }: DetailsSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
  },
  body: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
