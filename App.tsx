import { AppNavigator } from "./src/app/AppNavigator";
import { QueryProvider } from "./src/providers/QueryProvider";

export function App() {
  return (
    <QueryProvider>
      <AppNavigator />
    </QueryProvider>
  )
}