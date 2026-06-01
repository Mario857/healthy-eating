"use client";

import { SearchX } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { RecipeCard } from "@/components/shared/RecipeCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/shared/Button";
import { RecipeFilters } from "@/components/recipes/RecipeFilters";
import { useRecipeLibrary } from "@/hooks/useRecipeLibrary";

const RECIPES_GRID_CLASS =
  "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/**
 * The Recipes library page — searchable, filterable grid of all recipes.
 */
export default function RecipesPage() {
  const {
    filteredRecipes,
    resultCount,
    isLoading,
    searchTerm,
    mealFilter,
    dietFilters,
    respectAllergies,
    hasAllergens,
    setSearchTerm,
    setMealFilter,
    toggleDietFilter,
    toggleRespectAllergies,
    clearFilters,
  } = useRecipeLibrary();

  const loadingContent = <LoadingSpinner label="Loading recipes" />;

  const emptyContent = (
    <EmptyState
      icon={SearchX}
      title="No recipes found"
      description="Try adjusting your search or filters to find something delicious."
      action={
        <Button variant="secondary" size="sm" onClick={clearFilters}>
          Clear filters
        </Button>
      }
    />
  );

  const gridContent = (
    <ul className={RECIPES_GRID_CLASS} aria-label="Recipe list">
      {filteredRecipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} href={`/recipes/${recipe.slug}`} />
        </li>
      ))}
    </ul>
  );

  const bodyContent = (() => {
    if (isLoading) return loadingContent;
    if (filteredRecipes.length === 0) return emptyContent;
    return gridContent;
  })();

  const resultDescription = isLoading
    ? "Loading your recipe library…"
    : `${resultCount} ${resultCount === 1 ? "recipe" : "recipes"} found`;

  return (
    <div className="space-y-6 p-6">
      <SectionHeading title="Recipes" description={resultDescription} />
      <RecipeFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        mealFilter={mealFilter}
        onMealFilterChange={setMealFilter}
        dietFilters={dietFilters}
        onToggleDiet={toggleDietFilter}
        respectAllergies={respectAllergies}
        onToggleRespectAllergies={toggleRespectAllergies}
        hasAllergens={hasAllergens}
      />
      {bodyContent}
    </div>
  );
}
