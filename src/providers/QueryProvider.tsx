import { PropsWithChildren, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { onlineManager, QueryClient } from '@tanstack/react-query';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

const CACHE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'book-finder-query-cache',
  retry: ({ error }) => {
    console.warn('Could not save the book cache:', error);
    return undefined;
  },
});

onlineManager.setEventListener(setOnline =>
  NetInfo.addEventListener(({ isConnected, isInternetReachable }) => {
    setOnline(isConnected !== false && isInternetReachable !== false);
  }),
);

export function QueryProvider({ children }: PropsWithChildren) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            gcTime: CACHE_MAX_AGE_MS,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister, maxAge: CACHE_MAX_AGE_MS, buster: '1' }}
      onError={() => console.warn('Could not restore the book cache.')}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
