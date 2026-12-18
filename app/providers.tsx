"use client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { useEffect } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 604800000,
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const localStoragePersister = createSyncStoragePersister({
      storage: localStorage,
    });
    const persistLocalStorage = persistQueryClient({
      queryClient,
      persister: localStoragePersister,
      maxAge: 604800000,
    });
    return () => persistLocalStorage[0]();
  }, []);
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
