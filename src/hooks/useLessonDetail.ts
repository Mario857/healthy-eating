"use client";

import { useState, useCallback } from "react";
import { useQueryLesson } from "@/hooks/useQueryLesson";

const PERCENT_MAX = 100;
const STEP_INDEX_ZERO = 0;

/**
 * Drives the Lesson Detail view — loads the lesson by slug and tracks which
 * steps the learner has marked as complete.
 *
 * @param slug - The lesson's URL slug.
 */
export function useLessonDetail(slug: string) {
  const { lesson, isLessonLoading } = useQueryLesson(slug);

  const [completedSteps, setCompletedSteps] = useState<Set<number>>(
    new Set(),
  );

  const toggleStep = useCallback((index: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  const stepCount = lesson?.steps.length ?? STEP_INDEX_ZERO;
  const completedCount = completedSteps.size;
  const progressPercent =
    stepCount > STEP_INDEX_ZERO
      ? Math.round((completedCount / stepCount) * PERCENT_MAX)
      : STEP_INDEX_ZERO;

  return {
    lesson,
    isLoading: isLessonLoading,
    completedSteps,
    toggleStep,
    completedCount,
    stepCount,
    progressPercent,
  };
}
