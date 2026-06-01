"use client";

import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const STALE_TIME_MS = 5 * 60 * 1000;

interface Props {
  children: React.ReactNode;
}

/**
 * Provides the TanStack Query client to the app. The client is created once
 * per browser session via `useState` so it survives re-renders but is never
 * shared across requests.
 */
export function QueryProvider({ children }: Props) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: STALE_TIME_MS,
            refetchOnWindowFocus: false,
            retry: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
