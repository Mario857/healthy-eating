/**
 * Centralised, collision-free query key factory. Every TanStack Query hook
 * derives its key from here so cache invalidation stays consistent.
 */
export const queryKeys = {
  recipes: {
    all: ["recipes"] as const,
    detail: (slug: string) => ["recipes", "detail", slug] as const,
  },
  lessons: {
    all: ["lessons"] as const,
    detail: (slug: string) => ["lessons", "detail", slug] as const,
  },
} as const;
