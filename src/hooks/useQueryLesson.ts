import { useQuery } from "@tanstack/react-query";
import { fetchLessonBySlug } from "@/lib/data/lessonApi";
import { queryKeys } from "@/lib/data/queryKeys";

/**
 * Loads a single lesson by slug.
 * @param slug - The lesson slug from the route.
 * @returns `lesson` (null when not found / loading) and its loading flag.
 */
export function useQueryLesson(slug: string) {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.lessons.detail(slug),
    queryFn: () => fetchLessonBySlug(slug),
  });

  return { lesson: data ?? null, isLessonLoading: isLoading };
}
