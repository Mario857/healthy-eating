"use client";

import { useState, useMemo } from "react";
import { useQueryRecipes } from "@/hooks/useQueryRecipes";
import { usePreferencesStore } from "@/lib/store/usePreferencesStore";
import type { MealType, DietTag } from "@/types/recipe";

/** The "All" sentinel value for the meal-type filter. */
const MEAL_FILTER_ALL = "all" as const;

type MealFilter = MealType | typeof MEAL_FILTER_ALL;

/**
 * Drives the Recipes library page — loads all recipes and applies search,
 * meal-type, diet, and allergen filters via `useMemo`.
 */
export function useRecipeLibrary() {
  const { recipes, isRecipesLoading } = useQueryRecipes();
  const userAllergens = usePreferencesStore((s) => s.profile.allergens);

  const [searchTerm, setSearchTerm] = useState("");
  const [mealFilter, setMealFilter] = useState<MealFilter>(MEAL_FILTER_ALL);
  const [dietFilters, setDietFilters] = useState<DietTag[]>([]);
  const [respectAllergies, setRespectAllergies] = useState(true);

  const filteredRecipes = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return recipes.filter((recipe) => {
      // Search filter: match title or summary
      if (normalizedSearch.length > 0) {
        const inTitle = recipe.title.toLowerCase().includes(normalizedSearch);
        const inSummary = recipe.summary.toLowerCase().includes(normalizedSearch);
        if (!inTitle && !inSummary) return false;
      }

      // Meal type filter
      if (mealFilter !== MEAL_FILTER_ALL && !recipe.mealTypes.includes(mealFilter)) {
        return false;
      }

      // Diet filters (ALL selected tags must be present)
      for (const tag of dietFilters) {
        if (!recipe.dietTags.includes(tag)) return false;
      }

      // Allergen exclusion
      if (respectAllergies && userAllergens.length > 0) {
        const hasConflict = recipe.allergens.some((a) => userAllergens.includes(a));
        if (hasConflict) return false;
      }

      return true;
    });
  }, [recipes, searchTerm, mealFilter, dietFilters, respectAllergies, userAllergens]);

  /** Toggle a diet tag on or off in the multi-select filter. */
  function toggleDietFilter(tag: DietTag) {
    setDietFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  /** Flip the allergen-exclusion setting. */
  function toggleRespectAllergies() {
    setRespectAllergies((prev) => !prev);
  }

  /** Reset all filters to their default state. */
  function clearFilters() {
    setSearchTerm("");
    setMealFilter(MEAL_FILTER_ALL);
    setDietFilters([]);
    setRespectAllergies(true);
  }

  return {
    // raw list
    recipes,
    filteredRecipes,
    resultCount: filteredRecipes.length,
    isLoading: isRecipesLoading,

    // filter state
    searchTerm,
    mealFilter,
    dietFilters,
    respectAllergies,
    hasAllergens: userAllergens.length > 0,

    // handlers
    setSearchTerm,
    setMealFilter,
    toggleDietFilter,
    toggleRespectAllergies,
    clearFilters,
  };
}
