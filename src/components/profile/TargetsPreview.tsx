"use client";

import { Beef, Wheat, Droplets, Flame, Leaf } from "lucide-react";
import { ProgressRing } from "@/components/shared/ProgressRing";
import { StatTile } from "@/components/shared/StatTile";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories, formatGrams, formatLiters } from "@/lib/helpers/format";
import { MACRO_META } from "@/lib/constants/nutrition";
import type { NutritionTargets } from "@/types/nutrition";

/** Ring outer diameter in pixels. */
const RING_SIZE = 140;

/** Ring stroke width in pixels. */
const RING_STROKE = 13;

export interface TargetsPreviewProps {
  targets: NutritionTargets;
}

/**
 * A live-updating preview card showing the user's computed daily nutrition
 * targets — calories ring, macros, fiber, and water. Updates in real time as
 * the profile form is edited.
 */
export function TargetsPreview({ targets }: TargetsPreviewProps) {
  const calorieLabel = `${formatCalories(targets.calories)} kcal`;

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold text-text-primary">Your daily targets</h3>
        <p className="mt-0.5 text-sm text-text-secondary">
          Updates live as you edit your profile
        </p>
      </div>

      {/* Calorie ring — centered hero */}
      <div
        className={mergeClassNames(
          "flex flex-col items-center justify-center rounded-2xl",
          "bg-accent-soft border border-accent-primary/20 py-6",
        )}
      >
        <ProgressRing
          value={targets.calories}
          max={targets.calories}
          accent="calories"
          size={RING_SIZE}
          strokeWidth={RING_STROKE}
        >
          <span className="text-2xl font-bold tabular-nums text-text-primary leading-none">
            {formatCalories(targets.calories)}
          </span>
          <span className="mt-0.5 text-xs font-medium text-text-muted leading-none">
            kcal / day
          </span>
        </ProgressRing>
        <p className="mt-3 text-sm font-medium text-accent-pressed">
          {calorieLabel}
        </p>
      </div>

      {/* Macro stat tiles */}
      <div className="space-y-2">
        <StatTile
          icon={Beef}
          title={MACRO_META.protein.label}
          value={formatGrams(targets.protein)}
          sublabel="daily target"
          accent={MACRO_META.protein.accent}
        />
        <StatTile
          icon={Wheat}
          title={MACRO_META.carbs.label}
          value={formatGrams(targets.carbs)}
          sublabel="daily target"
          accent={MACRO_META.carbs.accent}
        />
        <StatTile
          icon={Flame}
          title={MACRO_META.fat.label}
          value={formatGrams(targets.fat)}
          sublabel="daily target"
          accent={MACRO_META.fat.accent}
        />
        <StatTile
          icon={Leaf}
          title="Fiber"
          value={formatGrams(targets.fiber)}
          sublabel="daily target"
          accent="fiber"
        />
        <StatTile
          icon={Droplets}
          title="Water"
          value={formatLiters(targets.waterMl)}
          sublabel="daily target"
          accent="carbs"
        />
      </div>
    </div>
  );
}
