"use client";

import { useMemo, useState } from "react";
import { useQueryRecipes } from "@/hooks/useQueryRecipes";
import { useMealPlanStore } from "@/lib/store/useMealPlanStore";
import { usePreferencesStore } from "@/lib/store/usePreferencesStore";
import { useNutritionTargets } from "@/hooks/useNutritionTargets";
import { DAY_META, DAY_ORDER } from "@/lib/constants/planner";
import { MEAL_TYPE_META, MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";
import { sumNutrition, emptyNutrition } from "@/lib/helpers/nutrition";
import type { DayKey, MealSlot, WeeklyPlan } from "@/types/planner";
import type { Recipe } from "@/types/recipe";
import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";

/** Probability threshold for adding a snack when auto-generating a day. */
const SNACK_PROBABILITY = 0.5;

/** The meal slots that are always filled during auto-generate. */
const REQUIRED_MEAL_SLOTS: MealSlot[] = ["breakfast", "lunch", "dinner"];

/** The snack slot key, used when the random threshold passes. */
const SNACK_SLOT: MealSlot = "snack";

/** A single resolved meal slot, combining the slot key and the recipe (if any). */
export interface ResolvedSlot {
  slot: MealSlot;
  recipe: Recipe | undefined;
}

/** A single day's worth of resolved slots plus aggregated nutrition. */
export interface WeekGridDay {
  day: DayKey;
  /** The display label for this day. */
  label: string;
  /** All four meal slots, each with its resolved recipe. */
  slots: ResolvedSlot[];
  /** Sum of nutritionPerServing for all planned recipes on this day. */
  dayNutrition: NutritionFacts;
  /** Number of slots that have a recipe assigned. */
  plannedCount: number;
}

/**
 * All state and actions needed by the Weekly Planner UI.
 * Exposes the week grid, picker state, auto-generate, and clear helpers.
 */
export interface WeeklyPlannerState {
  /** Resolved week grid, one entry per day. */
  weekGrid: WeekGridDay[];
  /** Recipes filtered to the currently active slot (for the picker dialog). */
  pickerRecipes: Recipe[];
  /** The currently open picker slot, or null when the dialog is closed. */
  activeSlot: { day: DayKey; slot: MealSlot } | null;
  /** Formatted string label for the active slot (e.g. "Breakfast"). */
  activeSlotLabel: string | undefined;
  /** Open the recipe picker for a specific day/slot. */
  openPicker: (day: DayKey, slot: MealSlot) => void;
  /** Close the picker dialog without selecting a recipe. */
  closePicker: () => void;
  /** Assign the chosen recipe to the active slot, then close the picker. */
  chooseRecipe: (recipeId: string) => void;
  /** Generate a full allergen-safe, varied week and replace the current plan. */
  generateWeek: () => void;
  /** Clear every slot in the entire week. */
  clearWeek: () => void;
  /** Clear all slots for a specific day. */
  clearDay: (day: DayKey) => void;
  /** Total planned calories across the whole week. */
  weekCalories: number;
  /** The user's daily nutrition targets (for progress bars). */
  targets: NutritionTargets;
  /** True while recipes are loading from the API. */
  isLoading: boolean;
}

/**
 * Master hook for the Weekly Planner feature. Combines recipe data, the meal
 * plan store, user preferences, and nutrition targets into a single interface
 * for the planner page and its child components.
 */
export function useWeeklyPlanner(): WeeklyPlannerState {
  const { recipes, isRecipesLoading } = useQueryRecipes();
  const plan = useMealPlanStore((s) => s.plan);
  const setMeal = useMealPlanStore((s) => s.setMeal);
  const clearDayAction = useMealPlanStore((s) => s.clearDay);
  const clearWeekAction = useMealPlanStore((s) => s.clearWeek);
  const replacePlan = useMealPlanStore((s) => s.replacePlan);
  const profile = usePreferencesStore((s) => s.profile);
  const targets = useNutritionTargets();

  const [activeSlot, setActiveSlot] = useState<{
    day: DayKey;
    slot: MealSlot;
  } | null>(null);

  // Build a fast lookup map from recipe id to recipe object.
  const recipesById = useMemo<Map<string, Recipe>>(() => {
    const map = new Map<string, Recipe>();
    for (const recipe of recipes) {
      map.set(recipe.id, recipe);
    }
    return map;
  }, [recipes]);

  // Resolve the full week grid: one entry per day with slots and nutrition.
  const weekGrid = useMemo<WeekGridDay[]>(() => {
    return DAY_ORDER.map((day) => {
      const dayPlan = plan[day] ?? {};

      const slots: ResolvedSlot[] = MEAL_TYPE_ORDER.map((slot) => {
        const recipeId = dayPlan[slot];
        const recipe = recipeId ? recipesById.get(recipeId) : undefined;
        return { slot, recipe };
      });

      const presentNutrition = slots.reduce<NutritionFacts[]>((acc, s) => {
        if (s.recipe !== undefined) acc.push(s.recipe.nutritionPerServing);
        return acc;
      }, []);

      const dayNutrition =
        presentNutrition.length > 0
          ? sumNutrition(presentNutrition)
          : emptyNutrition();

      const plannedCount = slots.filter((s) => s.recipe !== undefined).length;

      return {
        day,
        label: DAY_META[day].label,
        slots,
        dayNutrition,
        plannedCount,
      };
    });
  }, [plan, recipesById]);

  // Recipes eligible for the currently active picker slot.
  const pickerRecipes = useMemo<Recipe[]>(() => {
    const userAllergens = new Set(profile.allergens);
    const userDietPrefs = new Set(profile.dietPreferences);
    const targetSlot = activeSlot?.slot;

    const eligible = recipes.filter((recipe) => {
      // Must match the meal type for this slot (or show all if no slot active).
      if (targetSlot && !recipe.mealTypes.includes(targetSlot)) return false;
      // Must not contain any of the user's allergens.
      if (recipe.allergens.some((a) => userAllergens.has(a))) return false;
      return true;
    });

    // Boost recipes matching the user's diet preferences to the top.
    if (userDietPrefs.size === 0) return eligible;

    const preferred: Recipe[] = [];
    const rest: Recipe[] = [];
    for (const recipe of eligible) {
      const matchesPref = recipe.dietTags.some((tag) => userDietPrefs.has(tag));
      if (matchesPref) {
        preferred.push(recipe);
      } else {
        rest.push(recipe);
      }
    }
    return [...preferred, ...rest];
  }, [recipes, activeSlot, profile.allergens, profile.dietPreferences]);

  const openPicker = (day: DayKey, slot: MealSlot) => {
    setActiveSlot({ day, slot });
  };

  const closePicker = () => {
    setActiveSlot(null);
  };

  const chooseRecipe = (recipeId: string) => {
    if (!activeSlot) return;
    setMeal(activeSlot.day, activeSlot.slot, recipeId);
    setActiveSlot(null);
  };

  /**
   * Build a varied, allergen-safe weekly plan. For each day:
   * - Always fills breakfast, lunch, dinner.
   * - Fills snack ~50% of the time.
   * - Avoids assigning the same recipe as the previous day for the same slot.
   */
  const generateWeek = () => {
    const userAllergens = new Set(profile.allergens);

    // Pre-bucket allergen-safe recipes by meal slot for fast lookup.
    const safeBySlot = new Map<MealSlot, Recipe[]>();
    for (const slot of MEAL_TYPE_ORDER) {
      safeBySlot.set(
        slot,
        recipes.filter(
          (r) =>
            r.mealTypes.includes(slot) &&
            !r.allergens.some((a) => userAllergens.has(a)),
        ),
      );
    }

    // Tracks the recipe used on the previous day for each slot to avoid consecutive repeats.
    const prevDayRecipeId: Partial<Record<MealSlot, string>> = {};

    const next: WeeklyPlan = {
      mon: {},
      tue: {},
      wed: {},
      thu: {},
      fri: {},
      sat: {},
      sun: {},
    };

    for (const day of DAY_ORDER) {
      const includeSnack = Math.random() < SNACK_PROBABILITY;
      const slotsToFill: MealSlot[] = includeSnack
        ? [...REQUIRED_MEAL_SLOTS, SNACK_SLOT]
        : [...REQUIRED_MEAL_SLOTS];

      for (const slot of slotsToFill) {
        const pool = safeBySlot.get(slot) ?? [];
        if (pool.length === 0) continue;

        // Prefer a recipe that wasn't used yesterday in the same slot.
        const previousId = prevDayRecipeId[slot];
        const preferredPool =
          pool.length > 1 && previousId
            ? pool.filter((r) => r.id !== previousId)
            : pool;

        const chosen =
          preferredPool[Math.floor(Math.random() * preferredPool.length)];
        next[day][slot] = chosen.id;
        prevDayRecipeId[slot] = chosen.id;
      }
    }

    replacePlan(next);
  };

  const weekCalories = useMemo(() => {
    return weekGrid.reduce((sum, day) => sum + day.dayNutrition.calories, 0);
  }, [weekGrid]);

  const activeSlotLabel = activeSlot
    ? MEAL_TYPE_META[activeSlot.slot].label
    : undefined;

  return {
    weekGrid,
    pickerRecipes,
    activeSlot,
    activeSlotLabel,
    openPicker,
    closePicker,
    chooseRecipe,
    generateWeek,
    clearWeek: clearWeekAction,
    clearDay: clearDayAction,
    weekCalories,
    targets,
    isLoading: isRecipesLoading,
  };
}
