import type {
  ActivityLevel,
  BiologicalSex,
  UserProfile,
  WeightGoal,
} from "@/types/preferences";

/** Starting profile for a new user, tuned to produce a sensible default plan. */
export const DEFAULT_PROFILE: UserProfile = {
  name: "Friend",
  sex: "female",
  age: 30,
  heightCm: 168,
  weightKg: 65,
  activityLevel: "moderate",
  goal: "maintain",
  dietPreferences: [],
  allergens: [],
  customCalorieTarget: undefined,
  unitSystem: "metric",
};

/** Labels and guidance for each activity level, shown in the profile form. */
export const ACTIVITY_LEVEL_META: Record<
  ActivityLevel,
  { label: string; description: string }
> = {
  sedentary: { label: "Sedentary", description: "Little to no exercise" },
  light: { label: "Lightly active", description: "Light exercise 1–3 days/week" },
  moderate: {
    label: "Moderately active",
    description: "Moderate exercise 3–5 days/week",
  },
  active: { label: "Active", description: "Hard exercise 6–7 days/week" },
  "very-active": {
    label: "Very active",
    description: "Physical job or twice-daily training",
  },
};

/** Ordered activity levels for select controls. */
export const ACTIVITY_LEVELS: ActivityLevel[] = [
  "sedentary",
  "light",
  "moderate",
  "active",
  "very-active",
];

/** Labels and guidance for each weight goal. */
export const GOAL_META: Record<
  WeightGoal,
  { label: string; description: string }
> = {
  lose: { label: "Lose weight", description: "A gentle calorie deficit" },
  maintain: { label: "Maintain", description: "Stay at your current weight" },
  gain: { label: "Build muscle", description: "A modest calorie surplus" },
};

/** Ordered goals for select controls. */
export const WEIGHT_GOALS: WeightGoal[] = ["lose", "maintain", "gain"];

/** Labels for biological sex options. */
export const SEX_META: Record<BiologicalSex, { label: string }> = {
  female: { label: "Female" },
  male: { label: "Male" },
};

/** Ordered sexes for select controls. */
export const SEXES: BiologicalSex[] = ["female", "male"];
