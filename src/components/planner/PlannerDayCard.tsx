"use client";

import { Trash2 } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { IconButton } from "@/components/shared/IconButton";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { MealSlotCell } from "@/components/planner/MealSlotCell";
import { DAY_META } from "@/lib/constants/planner";
import { formatCalories } from "@/lib/helpers/format";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { DayKey, MealSlot } from "@/types/planner";
import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";
import type { Recipe } from "@/types/recipe";

/** A single resolved slot, passed down from the week grid. */
interface SlotEntry {
  slot: MealSlot;
  recipe: Recipe | undefined;
}

interface Props {
  day: DayKey;
  slots: SlotEntry[];
  dayNutrition: NutritionFacts;
  targets: NutritionTargets;
  onOpenPicker: (day: DayKey, slot: MealSlot) => void;
  onClearDay: (day: DayKey) => void;
}

/**
 * A card representing one day in the weekly planner.
 * Shows the day label, calorie progress, and each meal slot.
 */
export function PlannerDayCard({
  day,
  slots,
  dayNutrition,
  targets,
  onOpenPicker,
  onClearDay,
}: Props) {
  const dayLabel = DAY_META[day].label;
  const hasAnyMeal = slots.some((s) => s.recipe !== undefined);
  const caloriesText = formatCalories(dayNutrition.calories);

  const clearButton = hasAnyMeal ? (
    <IconButton
      icon={Trash2}
      label={`Clear all meals for ${dayLabel}`}
      size="sm"
      variant="ghost"
      onClick={() => onClearDay(day)}
    />
  ) : null;

  return (
    <Card variant="elevated" padding="none">
      {/* Day header */}
      <div
        className={mergeClassNames(
          "flex items-center justify-between gap-3",
          "border-b border-border-subtle px-4 pb-3 pt-4",
        )}
      >
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-text-primary">{dayLabel}</h3>
          <p className="mt-0.5 text-xs text-text-muted">
            {caloriesText} / {formatCalories(targets.calories)} kcal
          </p>
          <ProgressBar
            value={dayNutrition.calories}
            max={targets.calories}
            accent="calories"
            size="sm"
            className="mt-1.5"
          />
        </div>
        {clearButton}
      </div>

      {/* Meal slots */}
      <ul className="space-y-1 px-2 py-2">
        {slots.map(({ slot, recipe }) => (
          <MealSlotCell
            key={slot}
            day={day}
            slot={slot}
            recipe={recipe}
            onOpenPicker={onOpenPicker}
          />
        ))}
      </ul>
    </Card>
  );
}
