"use client";

import { Salad, Trash2 } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { EmptyState } from "@/components/shared/EmptyState";
import { IconButton } from "@/components/shared/IconButton";
import { NumberStepper } from "@/components/shared/NumberStepper";
import { NutritionSummary } from "@/components/shared/NutritionSummary";
import { formatCalories } from "@/lib/helpers/format";
import type { MealLine } from "@/hooks/useMealDesigner";
import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";

const STEPPER_STEP = 10;
const STEPPER_MIN = 1;
const STEPPER_MAX = 1000;

interface Props {
  mealLines: MealLine[];
  mealNutrition: NutritionFacts;
  targets: NutritionTargets;
  isEmpty: boolean;
  onSetGrams: (ingredientId: string, grams: number) => void;
  onRemove: (ingredientId: string) => void;
  onOpenSave: () => void;
  onClear: () => void;
}

/**
 * Right panel of the Meal Designer. Shows the working meal's ingredient list
 * with portion steppers, plus a live NutritionSummary against daily targets.
 */
export function DesignedMealPanel({
  mealLines,
  mealNutrition,
  targets,
  isEmpty,
  onSetGrams,
  onRemove,
  onOpenSave,
  onClear,
}: Props) {
  const emptyStateNode = (
    <EmptyState
      icon={Salad}
      title="Start adding ingredients"
      description="Pick ingredients from the left panel and they'll appear here with live nutrition."
    />
  );

  const mealContentNode = (
    <>
      <ul className="divide-y divide-border-subtle" aria-label="Meal ingredients">
        {mealLines.map(({ ingredient, grams, nutrition }) => (
          <li
            key={ingredient.id}
            className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="text-xl leading-none shrink-0" aria-hidden>
              {ingredient.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">
                {ingredient.name}
              </p>
              <p className="text-xs text-text-muted tabular-nums">
                {formatCalories(nutrition.calories)} kcal
              </p>
            </div>
            <NumberStepper
              value={grams}
              onChange={(val) => onSetGrams(ingredient.id, val)}
              step={STEPPER_STEP}
              min={STEPPER_MIN}
              max={STEPPER_MAX}
              suffix="g"
              ariaLabel={`Portion of ${ingredient.name} in grams`}
            />
            <IconButton
              icon={Trash2}
              label={`Remove ${ingredient.name}`}
              size="sm"
              variant="ghost"
              onClick={() => onRemove(ingredient.id)}
            />
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-border-subtle pt-5">
        <NutritionSummary
          nutrition={mealNutrition}
          targets={targets}
          ringSize={120}
        />
      </div>
    </>
  );

  const bodyNode = isEmpty ? emptyStateNode : mealContentNode;

  return (
    <Card variant="elevated" padding="md" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">Your meal</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            disabled={isEmpty}
            onClick={onClear}
            aria-label="Clear all ingredients from meal"
          >
            Clear
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={isEmpty}
            onClick={onOpenSave}
            aria-label="Save this meal"
          >
            Save meal
          </Button>
        </div>
      </div>

      {bodyNode}
    </Card>
  );
}
