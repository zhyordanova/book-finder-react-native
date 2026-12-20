import { Image, StyleSheet, Text, View } from 'react-native';

import { colors, radii, typography } from '../../../theme';

interface Props {
  uri?: string;
}

export function BookCover({ uri }: Props) {
  if (!uri) {
    return (
      <View style={[styles.cover, styles.placeholder]}>
        <Text style={styles.placeholderText}>No cover</Text>
      </View>
    );
  }

  return <Image source={{ uri }} style={styles.cover} resizeMode="cover" />;
}

const styles = StyleSheet.create({
  cover: {
    width: 60,
    height: 90,
    borderRadius: radii.md,
  },
  placeholder: {
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
