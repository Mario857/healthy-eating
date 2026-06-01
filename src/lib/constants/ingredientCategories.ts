import type { IngredientCategory } from "@/types/ingredient";

/**
 * Display metadata (label + emoji) for each ingredient category. Used by the
 * meal-designer picker to render category filter chips.
 */
export const INGREDIENT_CATEGORY_META: Record<
  IngredientCategory,
  { label: string; emoji: string }
> = {
  protein: { label: "Protein", emoji: "🍗" },
  grain: { label: "Grains", emoji: "🌾" },
  vegetable: { label: "Vegetables", emoji: "🥦" },
  fruit: { label: "Fruit", emoji: "🍎" },
  dairy: { label: "Dairy", emoji: "🥛" },
  legume: { label: "Legumes", emoji: "🫘" },
  fat: { label: "Fats & Nuts", emoji: "🥑" },
  other: { label: "Other", emoji: "🍯" },
};

/**
 * The preferred display order for category filter chips in the meal-designer
 * picker — nutritionally logical grouping from macro staples to extras.
 */
export const INGREDIENT_CATEGORY_ORDER: IngredientCategory[] = [
  "protein",
  "grain",
  "vegetable",
  "fruit",
  "legume",
  "dairy",
  "fat",
  "other",
];
