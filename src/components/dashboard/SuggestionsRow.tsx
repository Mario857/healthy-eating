"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { RecipeCard } from "@/components/shared/RecipeCard";
import type { Recipe } from "@/types/recipe";

export interface SuggestionsRowProps {
  /** Section heading text. */
  title: string;
  /** Recipes to display as suggestion cards. */
  recipes: Recipe[];
}

/**
 * A labelled grid of RecipeCards linking to the recipe detail page.
 * Used for "you might like" suggestions on the dashboard.
 */
export function SuggestionsRow({ title, recipes }: SuggestionsRowProps) {
  return (
    <section aria-label={title}>
      <SectionHeading title={title} className="mb-4" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            href={`/recipes/${recipe.slug}`}
          />
        ))}
      </div>
    </section>
  );
}
