import type { MealType } from "@/types/recipe";

/** Days of the week, keyed for stable storage and ordering. */
export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** Meal slots are the same four meal types used across the app. */
export type MealSlot = MealType;

/**
 * The weekly plan: for each day, an optional recipe id per meal slot.
 * Sparse by design — an unset slot simply has no key.
 */
export type WeeklyPlan = Record<DayKey, Partial<Record<MealSlot, string>>>;

/** A flattened plan entry, convenient for rendering and aggregation. */
export interface PlannedEntry {
  day: DayKey;
  slot: MealSlot;
  recipeId: string;
}
