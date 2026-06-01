import { useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "@/lib/data/recipeApi";
import { queryKeys } from "@/lib/data/queryKeys";

/**
 * Loads the full recipe library via TanStack Query.
 * @returns `recipes` (empty array until loaded) and its loading flag.
 */
export function useQueryRecipes() {
  const { data, isLoading } = useQuery({
    queryKey: queryKeys.recipes.all,
    queryFn: fetchRecipes,
  });

  return { recipes: data ?? [], isRecipesLoading: isLoading };
}
