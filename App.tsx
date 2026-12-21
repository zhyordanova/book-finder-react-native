import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './src/app/AppNavigator';
import { QueryProvider } from './src/providers/QueryProvider';

export function App() {
  return (
    <SafeAreaProvider>
      <QueryProvider>
        <AppNavigator />
      </QueryProvider>
    </SafeAreaProvider>
  );
}
