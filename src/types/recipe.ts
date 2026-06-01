import type { NutritionFacts } from "@/types/nutrition";

/** Which part of the day a recipe is intended for. */
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

/** Dietary classifications used for filtering and matching to preferences. */
export type DietTag =
  | "vegetarian"
  | "vegan"
  | "high-protein"
  | "gluten-free"
  | "low-carb"
  | "dairy-free"
  | "mediterranean";

/** Common allergens, surfaced so users can exclude unsafe recipes. */
export type Allergen =
  | "gluten"
  | "dairy"
  | "nuts"
  | "eggs"
  | "soy"
  | "shellfish"
  | "fish";

/** Relative effort/skill required to cook a recipe. */
export type RecipeDifficulty = "easy" | "medium" | "advanced";

/** A single ingredient line as displayed in a recipe (human-readable amounts). */
export interface RecipeIngredient {
  name: string;
  quantity: string;
  note?: string;
}

/** One step in a recipe's method, optionally timed for the cook timer. */
export interface RecipeStep {
  title: string;
  description: string;
  durationMinutes?: number;
}

/**
 * A complete, cookable recipe with method, nutrition, and classification.
 * `accent` references a macro/status color token used for its visual identity.
 */
export interface Recipe {
  id: string;
  slug: string;
  title: string;
  summary: string;
  emoji: string;
  accent: "protein" | "carbs" | "fat" | "fiber" | "calories";
  mealTypes: MealType[];
  dietTags: DietTag[];
  allergens: Allergen[];
  difficulty: RecipeDifficulty;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tips: string[];
  nutritionPerServing: NutritionFacts;
  featured: boolean;
}
