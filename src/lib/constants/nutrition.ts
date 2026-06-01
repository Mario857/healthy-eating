import type { ActivityLevel, WeightGoal } from "@/types/preferences";
import type { MacroKey } from "@/types/nutrition";
import type { AccentKey } from "@/lib/constants/theme";

/** Calories yielded per gram of each macronutrient (Atwater factors). */
export const CALORIES_PER_GRAM: Record<MacroKey, number> = {
  protein: 4,
  carbs: 4,
  fat: 9,
};

/** Display metadata for each macro, including its shared accent identity. */
export const MACRO_META: Record<
  MacroKey,
  { label: string; short: string; accent: AccentKey; unit: string }
> = {
  protein: { label: "Protein", short: "P", accent: "protein", unit: "g" },
  carbs: { label: "Carbs", short: "C", accent: "carbs", unit: "g" },
  fat: { label: "Fat", short: "F", accent: "fat", unit: "g" },
};

/** Ordered macros for consistent left-to-right rendering. */
export const MACRO_ORDER: MacroKey[] = ["protein", "carbs", "fat"];

/** TDEE multipliers applied to BMR by activity band. */
export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  "very-active": 1.9,
};

/** Calorie adjustment (kcal/day) applied for each weight goal. */
export const GOAL_CALORIE_DELTA: Record<WeightGoal, number> = {
  lose: -400,
  maintain: 0,
  gain: 350,
};

/** Mifflin-St Jeor sex constants. */
export const BMR_SEX_CONSTANT = { female: -161, male: 5 } as const;

/** Targets-formula tuning factors. */
export const PROTEIN_G_PER_KG = 1.8;
export const FAT_CALORIE_RATIO = 0.27;
export const FIBER_G_PER_1000_KCAL = 14;
export const WATER_ML_PER_KG = 33;

/** One logged glass of water. */
export const WATER_GLASS_ML = 250;

/** Floor to keep computed calorie targets in a safe, sensible range. */
export const MIN_CALORIE_TARGET = 1200;
