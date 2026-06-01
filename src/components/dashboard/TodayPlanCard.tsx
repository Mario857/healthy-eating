"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { MEAL_TYPE_META } from "@/lib/constants/taxonomy";
import { formatCalories } from "@/lib/helpers/format";
import type { TodayMealEntry } from "@/hooks/useDashboard";
import type { Recipe } from "@/types/recipe";

/** Icon size (px) for the "Add" prompt in an empty slot. */
const EMPTY_SLOT_ICON_SIZE = 14;

export interface TodayPlanCardProps {
  /** Resolved meal entries for today, in MEAL_TYPE_ORDER. */
  todaysMeals: TodayMealEntry[];
  /** Human-readable label for today, e.g. "Tuesday". */
  todayLabel: string;
}

interface MealRowProps {
  entry: TodayMealEntry;
}

/** Renders the right-hand side of a meal row when a recipe is planned. */
function FilledSlot({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className={mergeClassNames(
        "flex items-center gap-1.5",
        "text-sm font-medium text-text-primary",
        "rounded transition-all duration-150 ease-out",
        "hover:text-accent-primary focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-1",
      )}
    >
      <span className="line-clamp-1 max-w-44">{recipe.title}</span>
      <span className="shrink-0 text-xs text-text-muted tabular-nums">
        {formatCalories(recipe.nutritionPerServing.calories)} kcal
      </span>
    </Link>
  );
}

/** Renders the right-hand side of a meal row when the slot is empty. */
function EmptySlot() {
  return (
    <Link
      href="/planner"
      className={mergeClassNames(
        "inline-flex items-center gap-1",
        "text-sm text-text-muted",
        "rounded transition-all duration-150 ease-out",
        "hover:text-accent-primary focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-1",
      )}
    >
      <Plus size={EMPTY_SLOT_ICON_SIZE} aria-hidden />
      Add
    </Link>
  );
}

/** A single meal-slot row with icon, label, and filled/empty content. */
function MealRow({ entry }: MealRowProps) {
  const meta = MEAL_TYPE_META[entry.slot];
  const slotContent = entry.recipe ? (
    <FilledSlot recipe={entry.recipe} />
  ) : (
    <EmptySlot />
  );

  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="flex items-center gap-2.5 shrink-0">
        <span
          className="text-lg leading-none"
          aria-hidden
        >
          {meta.emoji}
        </span>
        <span className="text-sm font-medium text-text-secondary w-20">
          {meta.label}
        </span>
      </div>
      {slotContent}
    </div>
  );
}

/**
 * Card listing every meal slot for today, with recipe links or "Add" prompts.
 */
export function TodayPlanCard({ todaysMeals, todayLabel }: TodayPlanCardProps) {
  return (
    <Card variant="elevated" padding="md">
      <SectionHeading
        title="Today's plan"
        description={todayLabel}
        className="mb-1"
      />
      <div className="divide-y divide-border-subtle">
        {todaysMeals.map((entry) => (
          <MealRow key={entry.slot} entry={entry} />
        ))}
      </div>
    </Card>
  );
}
