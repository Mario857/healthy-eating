"use client";

import { Plus } from "lucide-react";
import { MEAL_TYPE_META } from "@/lib/constants/taxonomy";
import { formatCalories } from "@/lib/helpers/format";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { DayKey, MealSlot } from "@/types/planner";
import type { Recipe } from "@/types/recipe";

interface Props {
  day: DayKey;
  slot: MealSlot;
  recipe: Recipe | undefined;
  onOpenPicker: (day: DayKey, slot: MealSlot) => void;
}

/**
 * A single meal slot row inside a day card. Shows the assigned recipe
 * (tappable to change) or an empty "+ Add" prompt.
 */
export function MealSlotCell({ day, slot, recipe, onOpenPicker }: Props) {
  const meta = MEAL_TYPE_META[slot];

  const filledContent = recipe ? (
    <button
      type="button"
      onClick={() => onOpenPicker(day, slot)}
      aria-label={`Change ${meta.label}: ${recipe.title}`}
      className={mergeClassNames(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5",
        "text-left transition-all duration-150 ease-out",
        "hover:bg-bg-hover focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-elevated",
      )}
    >
      <span className="shrink-0 text-base" aria-hidden>
        {meta.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium text-text-muted">
          {meta.label}
        </span>
        <span className="block truncate text-sm font-semibold text-text-primary">
          {recipe.emoji} {recipe.title}
        </span>
      </span>
      <span className="shrink-0 text-xs text-text-muted">
        {formatCalories(recipe.nutritionPerServing.calories)} kcal
      </span>
    </button>
  ) : null;

  const emptyContent = !recipe ? (
    <button
      type="button"
      onClick={() => onOpenPicker(day, slot)}
      aria-label={`Add ${meta.label}`}
      className={mergeClassNames(
        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5",
        "text-left transition-all duration-150 ease-out",
        "border border-dashed border-border-subtle",
        "hover:border-accent-primary hover:bg-accent-soft",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-elevated",
        "group",
      )}
    >
      <span className="shrink-0 text-base opacity-50" aria-hidden>
        {meta.emoji}
      </span>
      <span className="flex-1 text-sm text-text-muted transition-all duration-150 ease-out group-hover:text-accent-primary">
        + Add {meta.label}
      </span>
      <Plus
        size={14}
        aria-hidden
        className="shrink-0 text-text-muted transition-all duration-150 ease-out group-hover:text-accent-primary"
      />
    </button>
  ) : null;

  const cellContent = recipe ? filledContent : emptyContent;

  return <li>{cellContent}</li>;
}
