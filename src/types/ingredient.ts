import type { NutritionFacts } from "@/types/nutrition";

/** Food groups used to organise the meal-designer ingredient picker. */
export type IngredientCategory =
  | "protein"
  | "grain"
  | "vegetable"
  | "fruit"
  | "dairy"
  | "legume"
  | "fat"
  | "other";

/**
 * A raw ingredient in the meal-designer database. Nutrition is stored per
 * 100g so any portion size can be computed by scaling.
 */
export interface Ingredient {
  id: string;
  name: string;
  emoji: string;
  category: IngredientCategory;
  nutritionPer100g: NutritionFacts;
  /** Sensible starting portion (grams) when the user adds this ingredient. */
  defaultPortionGrams: number;
  /** Human label for the default portion, e.g. "1 medium (120g)". */
  portionLabel: string;
}

/** An ingredient placed into a designed meal, with the chosen amount. */
export interface DesignedMealItem {
  ingredientId: string;
  grams: number;
}

/** A meal assembled in the designer and persisted by the user. */
export interface DesignedMeal {
  id: string;
  name: string;
  items: DesignedMealItem[];
  createdAt: number;
}
