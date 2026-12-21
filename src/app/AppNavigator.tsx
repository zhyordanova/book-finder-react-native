import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './navigationTypes';
import { NavigationContainer } from '@react-navigation/native';
import { BookSearchScreen } from '../features/books/screens/home/BookSearchScreen';
import { BookDetailsScreen } from '../features/books/screens/book-details/BookDetailsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="BookSearch"
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerTintColor: colors.textPrimary,
          headerTitleStyle: {
            color: colors.textPrimary,
          },
          statusBarStyle: 'dark',
          statusBarBackgroundColor: colors.background,
        }}
      >
        <Stack.Screen
          name="BookSearch"
          component={BookSearchScreen}
          options={{ title: 'Books' }}
        />
        <Stack.Screen
          name="BookDetails"
          component={BookDetailsScreen}
          options={{ title: 'Book Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
