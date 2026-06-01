"use client";

import { useState, useMemo } from "react";
import { useQueryLessons } from "@/hooks/useQueryLessons";
import type { TechniqueCategory } from "@/types/lesson";

/** The "All" sentinel for the category filter. */
const CATEGORY_FILTER_ALL = "all" as const;

type CategoryFilter = TechniqueCategory | typeof CATEGORY_FILTER_ALL;

/**
 * Drives the Cooking School page — loads all lessons and applies a category
 * filter. Also surfaces the featured subset for a highlight banner.
 */
export function useCookingSchool() {
  const { lessons, isLessonsLoading } = useQueryLessons();

  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>(CATEGORY_FILTER_ALL);

  const filteredLessons = useMemo(() => {
    if (categoryFilter === CATEGORY_FILTER_ALL) return lessons;
    return lessons.filter((lesson) => lesson.category === categoryFilter);
  }, [lessons, categoryFilter]);

  const featuredLessons = useMemo(
    () => lessons.filter((lesson) => lesson.featured),
    [lessons],
  );

  return {
    lessons,
    filteredLessons,
    featuredLessons,
    categoryFilter,
    setCategoryFilter,
    lessonCount: filteredLessons.length,
    isLoading: isLessonsLoading,
  };
}
