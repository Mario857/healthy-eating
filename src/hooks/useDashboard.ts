"use client";

import { useEffect, useMemo } from "react";
import { useQueryRecipes } from "@/hooks/useQueryRecipes";
import { useNutritionTargets } from "@/hooks/useNutritionTargets";
import { useMealPlanStore } from "@/lib/store/useMealPlanStore";
import { usePreferencesStore } from "@/lib/store/usePreferencesStore";
import { sumNutrition, emptyNutrition } from "@/lib/helpers/nutrition";
import { todayKey } from "@/lib/helpers/id";
import { MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";
import { JS_DAY_TO_KEY, DAY_ORDER } from "@/lib/constants/planner";
import { WATER_GLASS_ML } from "@/lib/constants/nutrition";
import type { Recipe } from "@/types/recipe";
import type { DayKey, MealSlot } from "@/types/planner";
import type { NutritionFacts, NutritionTargets } from "@/types/nutrition";

/** A resolved meal slot for today's plan view. */
export interface TodayMealEntry {
  slot: MealSlot;
  recipe: Recipe | undefined;
}

/** All data the dashboard page needs, derived from stores and queries. */
export interface DashboardData {
  /** Personalised time-based greeting, e.g. "Good morning". */
  greeting: string;
  /** First name from the user's profile. */
  name: string;
  /** Today's DayKey, e.g. "tue". */
  todayKey: DayKey;
  /** Ordered meal slots with their resolved recipe (or undefined). */
  todaysMeals: TodayMealEntry[];
  /** Aggregated nutrition for all planned meals today. */
  todayNutrition: NutritionFacts;
  /** User's daily nutrition targets. */
  targets: NutritionTargets;
  /** Millilitres of water logged today. */
  waterMl: number;
  /** Whole glasses logged today. */
  glasses: number;
  /** Target number of glasses derived from targets.waterMl. */
  targetGlasses: number;
  /** Log one additional glass of water. */
  addGlass: () => void;
  /** Remove one glass of water (floors at zero). */
  removeGlass: () => void;
  /** Number of meal slots that have a recipe planned for today. */
  plannedCount: number;
  /** Remaining calories to reach today's target (floored at 0). */
  caloriesRemaining: number;
  /** A single featured recipe chosen deterministically by today's date. */
  recipeOfTheDay: Recipe | undefined;
  /** A handful of recipes not already in today's plan, for inspiration. */
  suggestions: Recipe[];
  /** True while the recipe library is still loading. */
  isLoading: boolean;
}

// --- time-of-day greeting thresholds (24-hour) ---
const MORNING_START = 5;
const AFTERNOON_START = 12;
const EVENING_START = 18;

/** Milliseconds in a 24-hour day — used to compute day-of-year. */
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const GREETING_MORNING = "Good morning";
const GREETING_AFTERNOON = "Good afternoon";
const GREETING_EVENING = "Good evening";

/** Number of suggestion cards to show below the hero recipe. */
const SUGGESTION_COUNT = 3;

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= MORNING_START && hour < AFTERNOON_START) return GREETING_MORNING;
  if (hour >= AFTERNOON_START && hour < EVENING_START) return GREETING_AFTERNOON;
  return GREETING_EVENING;
};

/**
 * Centralises all dashboard logic: greeting, today's plan, nutrition totals,
 * water tracking, recipe-of-the-day, and suggestion picks.
 * @returns All data the dashboard page needs to render — zero logic in JSX.
 */
export function useDashboard(): DashboardData {
  const { recipes, isRecipesLoading } = useQueryRecipes();
  const targets = useNutritionTargets();
  const plan = useMealPlanStore((s) => s.plan);
  const waterMl = useMealPlanStore((s) => s.waterMl);
  const syncWaterDate = useMealPlanStore((s) => s.syncWaterDate);
  const addWater = useMealPlanStore((s) => s.addWater);
  const name = usePreferencesStore((s) => s.profile.name);

  // Roll water tally to a new day if the date changed since last visit.
  useEffect(() => {
    syncWaterDate(todayKey());
  }, [syncWaterDate]);

  const today = JS_DAY_TO_KEY[new Date().getDay()];
  const greeting = getGreeting();

  // Build a fast id→recipe lookup for the plan resolution below.
  const recipeMap = useMemo<Map<string, Recipe>>(() => {
    const map = new Map<string, Recipe>();
    for (const recipe of recipes) {
      map.set(recipe.id, recipe);
    }
    return map;
  }, [recipes]);

  // Resolve each slot for today using MEAL_TYPE_ORDER for consistent ordering.
  const todaysMeals = useMemo<TodayMealEntry[]>(() => {
    const todayPlan = plan[today] ?? {};
    return MEAL_TYPE_ORDER.map((slot) => {
      const recipeId = todayPlan[slot];
      return {
        slot,
        recipe: recipeId !== undefined ? recipeMap.get(recipeId) : undefined,
      };
    });
  }, [plan, today, recipeMap]);

  // Sum nutrition across all slots that have a resolved recipe.
  const todayNutrition = useMemo<NutritionFacts>(() => {
    const facts = todaysMeals
      .filter((entry): entry is TodayMealEntry & { recipe: Recipe } =>
        entry.recipe !== undefined,
      )
      .map((entry) => entry.recipe.nutritionPerServing);
    return facts.length > 0 ? sumNutrition(facts) : emptyNutrition();
  }, [todaysMeals]);

  // Water glass counts.
  const glasses = useMemo(
    () => Math.round(waterMl / WATER_GLASS_ML),
    [waterMl],
  );
  const targetGlasses = useMemo(
    () => Math.round(targets.waterMl / WATER_GLASS_ML),
    [targets.waterMl],
  );

  const addGlass = () => addWater(WATER_GLASS_ML);
  const removeGlass = () => addWater(-WATER_GLASS_ML);

  const plannedCount = useMemo(
    () => todaysMeals.filter((e) => e.recipe !== undefined).length,
    [todaysMeals],
  );

  const caloriesRemaining = useMemo(
    () => Math.max(0, targets.calories - todayNutrition.calories),
    [targets.calories, todayNutrition.calories],
  );

  // Pick a featured recipe deterministically by the day-of-year index so it
  // stays stable for the whole day but rotates across days.
  const recipeOfTheDay = useMemo<Recipe | undefined>(() => {
    const featured = recipes.filter((r) => r.featured);
    if (featured.length === 0) return undefined;
    const dayIndex = DAY_ORDER.indexOf(today);
    // Use day-of-year to spread across the full featured catalogue.
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const dayOfYear = Math.floor(diff / MS_PER_DAY);
    return featured[(dayIndex + dayOfYear) % featured.length];
  }, [recipes, today]);

  // Suggestions: recipes not already planned today, excluding recipe-of-the-day.
  const suggestions = useMemo<Recipe[]>(() => {
    const plannedIds = new Set(
      todaysMeals
        .filter((e): e is TodayMealEntry & { recipe: Recipe } => e.recipe !== undefined)
        .map((e) => e.recipe.id),
    );
    const rotdId = recipeOfTheDay?.id;
    return recipes
      .filter((r) => !plannedIds.has(r.id) && r.id !== rotdId)
      .slice(0, SUGGESTION_COUNT);
  }, [recipes, todaysMeals, recipeOfTheDay]);

  return {
    greeting,
    name,
    todayKey: today,
    todaysMeals,
    todayNutrition,
    targets,
    waterMl,
    glasses,
    targetGlasses,
    addGlass,
    removeGlass,
    plannedCount,
    caloriesRemaining,
    recipeOfTheDay,
    suggestions,
    isLoading: isRecipesLoading,
  };
}
