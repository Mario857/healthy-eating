import type { TechniqueCategory } from "@/types/lesson";

/**
 * Canonical display order for cooking-school technique categories.
 * Controls the order of filter chips on the Cooking School page.
 * Metadata (labels, emojis) live in `TECHNIQUE_CATEGORY_META` in taxonomy.ts.
 */
export const TECHNIQUE_CATEGORY_ORDER: TechniqueCategory[] = [
  "knife-skills",
  "cooking-methods",
  "meal-prep",
  "nutrition",
  "flavor",
  "baking",
];
