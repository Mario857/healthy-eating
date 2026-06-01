import { useMemo } from "react";
import { usePreferencesStore } from "@/lib/store/usePreferencesStore";
import { computeTargets } from "@/lib/helpers/nutrition";
import type { NutritionTargets } from "@/types/nutrition";

/**
 * Derives the user's daily nutrition targets from their persisted profile,
 * memoised so dependent components don't recompute on unrelated renders.
 * @returns The computed calorie, macro, fiber, and water targets.
 */
export function useNutritionTargets(): NutritionTargets {
  const profile = usePreferencesStore((state) => state.profile);
  return useMemo(() => computeTargets(profile), [profile]);
}
