import type { Allergen, DietTag } from "@/types/recipe";

/** Direction of the user's weight goal, which shifts the calorie target. */
export type WeightGoal = "lose" | "maintain" | "gain";

/** Biological sex input for the BMR calculation. */
export type BiologicalSex = "female" | "male";

/** Activity level multiplier band for total daily energy expenditure. */
export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very-active";

/** Measurement system for displaying weights and volumes. */
export type UnitSystem = "metric" | "imperial";

/**
 * The user's profile — the inputs that drive computed nutrition targets and
 * personalised recipe matching. `customCalorieTarget` overrides the computed
 * value when the user prefers to set energy intake manually.
 */
export interface UserProfile {
  name: string;
  sex: BiologicalSex;
  age: number;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  goal: WeightGoal;
  dietPreferences: DietTag[];
  allergens: Allergen[];
  customCalorieTarget: number | undefined;
  unitSystem: UnitSystem;
}
