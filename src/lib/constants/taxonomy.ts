import type {
  Allergen,
  DietTag,
  MealType,
  RecipeDifficulty,
} from "@/types/recipe";
import type { TechniqueCategory } from "@/types/lesson";

/** Display metadata for meal types, in day order. */
export const MEAL_TYPE_META: Record<
  MealType,
  { label: string; emoji: string }
> = {
  breakfast: { label: "Breakfast", emoji: "🌅" },
  lunch: { label: "Lunch", emoji: "🥗" },
  dinner: { label: "Dinner", emoji: "🍽️" },
  snack: { label: "Snack", emoji: "🍎" },
};

/** Canonical ordering for meal slots throughout the app. */
export const MEAL_TYPE_ORDER: MealType[] = [
  "breakfast",
  "lunch",
  "dinner",
  "snack",
];

/** Human labels for diet tags used in filters and badges. */
export const DIET_TAG_META: Record<DietTag, { label: string }> = {
  vegetarian: { label: "Vegetarian" },
  vegan: { label: "Vegan" },
  "high-protein": { label: "High protein" },
  "gluten-free": { label: "Gluten free" },
  "low-carb": { label: "Low carb" },
  "dairy-free": { label: "Dairy free" },
  mediterranean: { label: "Mediterranean" },
};

/** All diet tags, for building filter controls. */
export const DIET_TAGS: DietTag[] = [
  "vegetarian",
  "vegan",
  "high-protein",
  "gluten-free",
  "low-carb",
  "dairy-free",
  "mediterranean",
];

/** Human labels for allergens. */
export const ALLERGEN_META: Record<Allergen, { label: string }> = {
  gluten: { label: "Gluten" },
  dairy: { label: "Dairy" },
  nuts: { label: "Nuts" },
  eggs: { label: "Eggs" },
  soy: { label: "Soy" },
  shellfish: { label: "Shellfish" },
  fish: { label: "Fish" },
};

/** All allergens, for building exclusion controls. */
export const ALLERGENS: Allergen[] = [
  "gluten",
  "dairy",
  "nuts",
  "eggs",
  "soy",
  "shellfish",
  "fish",
];

/** Difficulty labels and the badge variant that encodes their intensity. */
export const DIFFICULTY_META: Record<
  RecipeDifficulty,
  { label: string; badge: "success" | "warning" | "danger" }
> = {
  easy: { label: "Easy", badge: "success" },
  medium: { label: "Medium", badge: "warning" },
  advanced: { label: "Advanced", badge: "danger" },
};

/** Cooking-school category labels. */
export const TECHNIQUE_CATEGORY_META: Record<
  TechniqueCategory,
  { label: string; emoji: string }
> = {
  "knife-skills": { label: "Knife skills", emoji: "🔪" },
  "cooking-methods": { label: "Cooking methods", emoji: "🔥" },
  "meal-prep": { label: "Meal prep", emoji: "🥡" },
  nutrition: { label: "Nutrition", emoji: "🧮" },
  flavor: { label: "Flavor", emoji: "🌿" },
  baking: { label: "Baking", emoji: "🥖" },
};
