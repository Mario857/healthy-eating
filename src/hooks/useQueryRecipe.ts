import { useQuery } from "@tanstack/react-query";
import { fetchRecipeBySlug } from "@/lib/data/recipeApi";
import { queryKeys } from "@/lib/data/queryKeys";

/**
 * Loads a single recipe by slug.
 * @param slug - The recipe slug from the route.
 * @returns `recipe` (null when not found / loading) and its loading flag.
 */
export function useQueryRecipe(slug: string) {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.recipes.detail(slug),
    queryFn: () => fetchRecipeBySlug(slug),
  });

  return { recipe: data ?? null, isRecipeLoading: isLoading };
}
