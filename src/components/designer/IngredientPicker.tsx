"use client";

import { Check, Plus, Search } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { ChipButton } from "@/components/shared/ChipButton";
import { IconButton } from "@/components/shared/IconButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories } from "@/lib/helpers/format";
import {
  INGREDIENT_CATEGORY_META,
  INGREDIENT_CATEGORY_ORDER,
} from "@/lib/constants/ingredientCategories";
import type { Ingredient, IngredientCategory } from "@/types/ingredient";

interface Props {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  categoryFilter: IngredientCategory | "all";
  onCategoryChange: (category: IngredientCategory | "all") => void;
  ingredients: Ingredient[];
  addedIds: Set<string>;
  onAdd: (ingredient: Ingredient) => void;
}

/**
 * Left panel of the Meal Designer. Shows a search input, category filter
 * chips, and a scrollable list of ingredients the user can add to their meal.
 */
export function IngredientPicker({
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  ingredients,
  addedIds,
  onAdd,
}: Props) {
  const emptyResultsNode =
    ingredients.length === 0 ? (
      <p className="py-8 text-center text-sm text-text-muted">
        No ingredients match your search.
      </p>
    ) : null;

  return (
    <Card variant="elevated" padding="none" className="flex flex-col">
      <div className="space-y-3 border-b border-border-subtle p-4">
        <h3 className="text-base font-semibold text-text-primary">
          Ingredients
        </h3>

        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ingredients…"
            aria-label="Search ingredients"
            className={mergeClassNames(
              "w-full rounded-lg border border-border-default bg-bg-inset",
              "py-2 pl-9 pr-3 text-sm text-text-primary",
              "placeholder:text-text-muted",
              "transition-all duration-150 ease-out",
              "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-elevated",
            )}
          />
        </div>

        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="group"
          aria-label="Filter by category"
        >
          <ChipButton
            label="All"
            isActive={categoryFilter === "all"}
            onClick={() => onCategoryChange("all")}
          />
          {INGREDIENT_CATEGORY_ORDER.map((cat) => {
            const meta = INGREDIENT_CATEGORY_META[cat];
            return (
              <ChipButton
                key={cat}
                label={meta.label}
                emoji={meta.emoji}
                isActive={categoryFilter === cat}
                onClick={() => onCategoryChange(cat)}
              />
            );
          })}
        </div>
      </div>

      <ul
        className="max-h-96 overflow-y-auto divide-y divide-border-subtle"
        aria-label="Ingredient list"
      >
        {emptyResultsNode}
        {ingredients.map((ingredient) => {
          const isAdded = addedIds.has(ingredient.id);
          const addButtonNode = isAdded ? (
            <IconButton
              icon={Check}
              label={`${ingredient.name} already added`}
              size="sm"
              variant="ghost"
              disabled
              className="text-success"
            />
          ) : (
            <IconButton
              icon={Plus}
              label={`Add ${ingredient.name}`}
              size="sm"
              variant="secondary"
              onClick={() => onAdd(ingredient)}
            />
          );

          return (
            <li
              key={ingredient.id}
              className={mergeClassNames(
                "flex items-center gap-3 px-4 py-3",
                "transition-colors duration-150",
                isAdded ? "bg-accent-soft/50" : "hover:bg-bg-hover",
              )}
            >
              <span className="text-xl leading-none" aria-hidden>
                {ingredient.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text-primary">
                  {ingredient.name}
                </p>
                <p className="text-xs text-text-muted">
                  {ingredient.portionLabel}
                  <span className="mx-1.5 text-border-default">·</span>
                  {formatCalories(ingredient.nutritionPer100g.calories)} kcal/100g
                </p>
              </div>
              {addButtonNode}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
