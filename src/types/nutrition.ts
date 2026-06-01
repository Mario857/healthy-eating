/**
 * Per-serving (or per-100g) nutrition facts.
 * Energy is in kcal; protein/carbs/fat/fiber/sugar in grams; sodium in mg.
 */
export interface NutritionFacts {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
}

/** The three energy-bearing macronutrients used for ring/bar visualisations. */
export type MacroKey = "protein" | "carbs" | "fat";

/**
 * A daily nutrition goal derived from the user's profile, against which
 * logged and planned intake is compared.
 */
export interface NutritionTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  waterMl: number;
}
