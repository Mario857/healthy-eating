import { useQuery } from "@tanstack/react-query";
import { fetchLessons } from "@/lib/data/lessonApi";
import { queryKeys } from "@/lib/data/queryKeys";

/**
 * Loads the full cooking-school lesson list via TanStack Query.
 * @returns `lessons` (empty array until loaded) and its loading flag.
 */
export function useQueryLessons() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.lessons.all,
    queryFn: fetchLessons,
  });

  return { lessons: data ?? [], isLessonsLoading: isLoading };
}
