import { ActivityIndicator, StyleSheet, View } from 'react-native';
import {
  LoadingStateSize,
  type LoadingStateSizeType,
} from '../constants';
import { colors } from '../theme';

interface LoadingStateProps {
  size?: LoadingStateSizeType;
  overlay?: boolean;
}

export function LoadingState({
  size = LoadingStateSize.Large,
  overlay = false,
}: LoadingStateProps) {
  return (
    <View style={[styles.container, overlay && styles.overlay]}>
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
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});
