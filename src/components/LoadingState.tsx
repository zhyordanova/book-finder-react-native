import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import {
  LoadingStateSize,
  type LoadingStateSizeType,
} from '../constants';
import { colors, spacing, typography } from '../theme';

interface LoadingStateProps {
  size?: LoadingStateSizeType;
  overlay?: boolean;
  message?: string;
}

export function LoadingState({
  size = LoadingStateSize.Large,
  overlay = false,
  message,
}: LoadingStateProps) {
  return (
    <View style={[styles.container, overlay && styles.overlay]}>
      <ActivityIndicator size={size} color={colors.primary} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  message: {
    ...typography.caption,
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
});
