import { RECIPES } from "@/lib/constants/recipes";
import type { Recipe } from "@/types/recipe";

/**
 * Catalog data source for recipes. Today this resolves from a local dataset;
 * the async signature keeps a single seam so it can be swapped for a real API
 * without touching the query hooks or components that consume it.
 * @returns All recipes in the library.
 */
export async function fetchRecipes(): Promise<Recipe[]> {
  return RECIPES;
}

/**
 * Look up a single recipe by its slug.
 * @param slug - The recipe's URL slug.
 * @returns The matching recipe, or null when none exists.
 */
export async function fetchRecipeBySlug(slug: string): Promise<Recipe | null> {
  return RECIPES.find((recipe) => recipe.slug === slug) ?? null;
}
