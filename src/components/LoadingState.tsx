import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface LoadingStateProps {
  size?: 'small' | 'large';
}

export function LoadingState({ size = 'large' }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
