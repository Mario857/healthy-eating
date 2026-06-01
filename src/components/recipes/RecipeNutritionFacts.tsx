import { Card } from "@/components/shared/Card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { MACRO_META, MACRO_ORDER } from "@/lib/constants/nutrition";
import { ACCENT_STYLES } from "@/lib/constants/theme";
import { formatCalories, formatGrams } from "@/lib/helpers/format";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { NutritionFacts } from "@/types/nutrition";

export interface RecipeNutritionFactsProps {
  nutrition: NutritionFacts;
  servings: number;
}

/** Total grams of the three energy macros — used to size progress bars. */
function totalMacroGrams(nutrition: NutritionFacts): number {
  return nutrition.protein + nutrition.carbs + nutrition.fat;
}

/**
 * Nutrition facts card for a recipe: prominent calorie figure, macro bars,
 * and secondary rows for fiber, sugar, and sodium.
 */
export function RecipeNutritionFacts({ nutrition, servings }: RecipeNutritionFactsProps) {
  const macroTotal = totalMacroGrams(nutrition);

  return (
    <Card>
      <h2 className="mb-5 text-base font-semibold text-text-primary">
        Nutrition per serving
        <span className="ml-2 text-sm font-normal text-text-muted">
          (of {servings})
        </span>
      </h2>

      {/* Calorie headline */}
      <div className="mb-5 flex items-baseline gap-2">
        <span className="text-4xl font-bold text-text-primary">
          {formatCalories(nutrition.calories)}
        </span>
        <span className="text-sm text-text-muted">kcal</span>
      </div>

      {/* Macro bars */}
      <div className="mb-5 space-y-3">
        {MACRO_ORDER.map((macro) => {
          const meta = MACRO_META[macro];
          const accent = ACCENT_STYLES[meta.accent];
          const value = nutrition[macro];

          return (
            <div key={macro} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span
                  className={mergeClassNames(
                    "font-medium",
                    accent.text,
                  )}
                >
                  {meta.label}
                </span>
                <span className="text-text-secondary">
                  {formatGrams(value)}
                </span>
              </div>
              <ProgressBar
                value={value}
                max={macroTotal}
                accent={meta.accent}
                size="md"
              />
            </div>
          );
        })}
      </div>

      {/* Secondary nutrients */}
      <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle overflow-hidden">
        {[
          { label: "Fiber", value: formatGrams(nutrition.fiber) },
          { label: "Sugar", value: formatGrams(nutrition.sugar) },
          { label: "Sodium", value: `${Math.round(nutrition.sodium)} mg` },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between px-3 py-2.5 text-sm"
          >
            <span className="text-text-secondary">{label}</span>
            <span className="font-medium text-text-primary">{value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
