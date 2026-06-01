"use client";

import { Search } from "lucide-react";
import { ChipButton } from "@/components/shared/ChipButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { MEAL_TYPE_META, MEAL_TYPE_ORDER, DIET_TAG_META, DIET_TAGS } from "@/lib/constants/taxonomy";
import type { MealType, DietTag } from "@/types/recipe";

const MEAL_FILTER_ALL = "all" as const;
type MealFilter = MealType | typeof MEAL_FILTER_ALL;

export interface RecipeFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  mealFilter: MealFilter;
  onMealFilterChange: (value: MealFilter) => void;
  dietFilters: DietTag[];
  onToggleDiet: (tag: DietTag) => void;
  respectAllergies: boolean;
  onToggleRespectAllergies: () => void;
  /** True when the user has at least one allergen set in their profile. */
  hasAllergens: boolean;
}

/**
 * Filter controls for the recipe library: search input, meal-type chips,
 * diet-tag chips, and an optional allergen-exclusion toggle.
 */
export function RecipeFilters({
  searchTerm,
  onSearchChange,
  mealFilter,
  onMealFilterChange,
  dietFilters,
  onToggleDiet,
  respectAllergies,
  onToggleRespectAllergies,
  hasAllergens,
}: RecipeFiltersProps) {
  const allergenToggle = hasAllergens ? (
    <ChipButton
      label="Hide my allergens"
      isActive={respectAllergies}
      onClick={onToggleRespectAllergies}
      aria-label={
        respectAllergies
          ? "Showing only safe recipes — click to show all"
          : "Allergen filter off — click to hide unsafe recipes"
      }
    />
  ) : null;

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          type="search"
          aria-label="Search recipes"
          placeholder="Search recipes…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className={mergeClassNames(
            "h-10 w-full rounded-lg border border-border-default bg-bg-elevated",
            "pl-9 pr-4 text-sm text-text-primary placeholder:text-text-muted",
            "transition-all duration-150 ease-out",
            "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary",
          )}
        />
      </div>

      {/* Meal-type filter */}
      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
        aria-label="Filter by meal type"
        role="group"
      >
        <ChipButton
          label="All"
          isActive={mealFilter === MEAL_FILTER_ALL}
          onClick={() => onMealFilterChange(MEAL_FILTER_ALL)}
        />
        {MEAL_TYPE_ORDER.map((type) => (
          <ChipButton
            key={type}
            label={MEAL_TYPE_META[type].label}
            emoji={MEAL_TYPE_META[type].emoji}
            isActive={mealFilter === type}
            onClick={() => onMealFilterChange(type)}
          />
        ))}
      </div>

      {/* Diet-tag filters + allergen toggle */}
      <div
        className="flex flex-wrap gap-2"
        aria-label="Filter by diet"
        role="group"
      >
        {DIET_TAGS.map((tag) => (
          <ChipButton
            key={tag}
            label={DIET_TAG_META[tag].label}
            isActive={dietFilters.includes(tag)}
            onClick={() => onToggleDiet(tag)}
          />
        ))}
        {allergenToggle}
      </div>
    </div>
  );
}
