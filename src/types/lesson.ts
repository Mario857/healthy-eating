import type { RecipeDifficulty } from "@/types/recipe";

/** Skill area a cooking lesson belongs to. */
export type TechniqueCategory =
  | "knife-skills"
  | "cooking-methods"
  | "meal-prep"
  | "nutrition"
  | "flavor"
  | "baking";

/** A single teaching step within a lesson. */
export interface LessonStep {
  title: string;
  description: string;
  tip?: string;
}

/**
 * A self-contained cooking-school lesson: a sequence of steps plus the
 * key things the learner should walk away knowing.
 */
export interface Lesson {
  id: string;
  slug: string;
  title: string;
  summary: string;
  emoji: string;
  accent: "protein" | "carbs" | "fat" | "fiber" | "calories";
  category: TechniqueCategory;
  difficulty: RecipeDifficulty;
  durationMinutes: number;
  steps: LessonStep[];
  keyTakeaways: string[];
  featured: boolean;
}
