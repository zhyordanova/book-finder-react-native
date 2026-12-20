import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './navigationTypes';
import { NavigationContainer } from '@react-navigation/native';
import { BookSearchScreen } from '../features/books/screens/BookSearchScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BookSearch">
        <Stack.Screen
          name="BookSearch"
          component={BookSearchScreen}
          options={{ title: 'Books' }}
        />
        {/* <Stack.Screen
          name="BookDetails"
          component={BookDetailsScreen}
          options={{ title: 'Book Details' }}
        /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
