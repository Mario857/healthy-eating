import { ProgressRing } from "@/components/shared/ProgressRing";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories, formatGrams } from "@/lib/helpers/format";
import { MACRO_META, MACRO_ORDER } from "@/lib/constants/nutrition";
import type { AccentKey } from "@/lib/constants/theme";
import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";
import type { WithClassnames } from "@/types/common";

export interface NutritionSummaryProps extends WithClassnames {
  /** Aggregated intake to display. */
  nutrition: NutritionFacts;
  /** Daily goals to compare against. */
  targets: NutritionTargets;
  ringSize?: number;
}

interface MacroRowProps {
  label: string;
  value: number;
  target: number;
  accent: AccentKey;
}

const DEFAULT_RING_SIZE = 132;

function MacroRow({ label, value, target, accent }: MacroRowProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-text-secondary">{label}</span>
        <span className="tabular-nums text-text-muted">
          <span className="font-semibold text-text-primary">
            {formatGrams(value)}
          </span>{" "}
          / {formatGrams(target)}
        </span>
      </div>
      <ProgressBar value={value} max={target} accent={accent} size="sm" />
    </div>
  );
}

/**
 * Side-by-side calorie ring and macro/fiber progress bars comparing intake to
 * the day's targets. Reused by the dashboard, designer, and planner.
 */
export function NutritionSummary({
  nutrition,
  targets,
  ringSize = DEFAULT_RING_SIZE,
  className,
}: NutritionSummaryProps) {
  const macroValue: Record<(typeof MACRO_ORDER)[number], number> = {
    protein: nutrition.protein,
    carbs: nutrition.carbs,
    fat: nutrition.fat,
  };
  const macroTarget: Record<(typeof MACRO_ORDER)[number], number> = {
    protein: targets.protein,
    carbs: targets.carbs,
    fat: targets.fat,
  };

  return (
    <div
      className={mergeClassNames(
        "flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8",
        className,
      )}
    >
      <ProgressRing
        value={nutrition.calories}
        max={targets.calories}
        accent="calories"
        size={ringSize}
      >
        <span className="text-2xl font-bold tabular-nums text-text-primary">
          {formatCalories(nutrition.calories)}
        </span>
        <span className="text-xs text-text-muted">
          / {formatCalories(targets.calories)} kcal
        </span>
      </ProgressRing>

      <div className="w-full flex-1 space-y-3">
        {MACRO_ORDER.map((macro) => (
          <MacroRow
            key={macro}
            label={MACRO_META[macro].label}
            value={macroValue[macro]}
            target={macroTarget[macro]}
            accent={MACRO_META[macro].accent}
          />
        ))}
        <MacroRow
          label="Fiber"
          value={nutrition.fiber}
          target={targets.fiber}
          accent="fiber"
        />
      </div>
    </div>
  );
}
