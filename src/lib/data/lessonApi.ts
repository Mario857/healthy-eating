import { LESSONS } from "@/lib/constants/lessons";
import type { Lesson } from "@/types/lesson";

/**
 * Catalog data source for cooking-school lessons. Mirrors the recipe API's
 * async seam so a real backend can replace it transparently later.
 * @returns All lessons in the curriculum.
 */
export async function fetchLessons(): Promise<Lesson[]> {
  return LESSONS;
}

/**
 * Look up a single lesson by its slug.
 * @param slug - The lesson's URL slug.
 * @returns The matching lesson, or null when none exists.
 */
export async function fetchLessonBySlug(slug: string): Promise<Lesson | null> {
  return LESSONS.find((lesson) => lesson.slug === slug) ?? null;
}
