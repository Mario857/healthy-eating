import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";
import type { UserProfile } from "@/types/preferences";
import {
  ACTIVITY_MULTIPLIERS,
  BMR_SEX_CONSTANT,
  CALORIES_PER_GRAM,
  FAT_CALORIE_RATIO,
  FIBER_G_PER_1000_KCAL,
  GOAL_CALORIE_DELTA,
  MIN_CALORIE_TARGET,
  PROTEIN_G_PER_KG,
  WATER_ML_PER_KG,
} from "@/lib/constants/nutrition";

const PER_100G_BASIS = 100;
const KCAL_PER_1000 = 1000;

/** A zeroed nutrition record, used as a reduce seed and empty state. */
export function emptyNutrition(): NutritionFacts {
  return { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 };
}

/**
 * Scale a per-100g nutrition record to an arbitrary portion in grams.
 * @param per100g - Nutrition values measured per 100 grams.
 * @param grams - The portion size to scale to.
 * @returns Nutrition for the given portion.
 */
export function scaleNutrition(
  per100g: NutritionFacts,
  grams: number,
): NutritionFacts {
  const factor = grams / PER_100G_BASIS;
  return {
    calories: per100g.calories * factor,
    protein: per100g.protein * factor,
    carbs: per100g.carbs * factor,
    fat: per100g.fat * factor,
    fiber: per100g.fiber * factor,
    sugar: per100g.sugar * factor,
    sodium: per100g.sodium * factor,
  };
}

/**
 * Add two nutrition records together field by field.
 * @returns The element-wise sum.
 */
export function addNutrition(
  a: NutritionFacts,
  b: NutritionFacts,
): NutritionFacts {
  return {
    calories: a.calories + b.calories,
    protein: a.protein + b.protein,
    carbs: a.carbs + b.carbs,
    fat: a.fat + b.fat,
    fiber: a.fiber + b.fiber,
    sugar: a.sugar + b.sugar,
    sodium: a.sodium + b.sodium,
  };
}

/**
 * Sum a list of nutrition records into a single total.
 * @returns The aggregate nutrition.
 */
export function sumNutrition(items: NutritionFacts[]): NutritionFacts {
  return items.reduce(addNutrition, emptyNutrition());
}

/**
 * Compute basal metabolic rate via the Mifflin-St Jeor equation.
 * @returns Estimated resting calories per day.
 */
export function computeBmr(profile: UserProfile): number {
  const { weightKg, heightCm, age, sex } = profile;
  return 10 * weightKg + 6.25 * heightCm - 5 * age + BMR_SEX_CONSTANT[sex];
}

/**
 * Derive daily nutrition targets from a user's profile. Honors a manual
 * calorie override when set, otherwise estimates from BMR, activity, and goal.
 * @returns Calorie, macro, fiber, and water targets for the day.
 */
export function computeTargets(profile: UserProfile): NutritionTargets {
  const bmr = computeBmr(profile);
  const tdee = bmr * ACTIVITY_MULTIPLIERS[profile.activityLevel];
  const estimated = Math.round(tdee + GOAL_CALORIE_DELTA[profile.goal]);
  const calories = Math.max(
    MIN_CALORIE_TARGET,
    profile.customCalorieTarget ?? estimated,
  );

  const protein = Math.round(profile.weightKg * PROTEIN_G_PER_KG);
  const fat = Math.round((calories * FAT_CALORIE_RATIO) / CALORIES_PER_GRAM.fat);
  const proteinCalories = protein * CALORIES_PER_GRAM.protein;
  const fatCalories = fat * CALORIES_PER_GRAM.fat;
  const carbs = Math.max(
    0,
    Math.round((calories - proteinCalories - fatCalories) / CALORIES_PER_GRAM.carbs),
  );
  const fiber = Math.round((calories / KCAL_PER_1000) * FIBER_G_PER_1000_KCAL);
  const waterMl = Math.round(profile.weightKg * WATER_ML_PER_KG);

  return { calories, protein, carbs, fat, fiber, waterMl };
}
