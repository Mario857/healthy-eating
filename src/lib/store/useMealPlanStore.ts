import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DayKey, MealSlot, WeeklyPlan } from "@/types/planner";
import { todayKey } from "@/lib/helpers/id";

/** Build a fresh, empty week with an entry for every day. */
function createEmptyPlan(): WeeklyPlan {
  return {
    mon: {},
    tue: {},
    wed: {},
    thu: {},
    fri: {},
    sat: {},
    sun: {},
  };
}

interface MealPlanState {
  plan: WeeklyPlan;
  waterMl: number;
  waterDate: string;
  /** Assign a recipe to a specific day and meal slot. */
  setMeal: (day: DayKey, slot: MealSlot, recipeId: string) => void;
  /** Remove the recipe from a specific slot. */
  clearSlot: (day: DayKey, slot: MealSlot) => void;
  /** Clear every slot for a given day. */
  clearDay: (day: DayKey) => void;
  /** Clear the entire week. */
  clearWeek: () => void;
  /** Replace the whole plan (used by auto-generate). */
  replacePlan: (plan: WeeklyPlan) => void;
  /** Roll the water tally over to a new day when the date changes. */
  syncWaterDate: (today: string) => void;
  /** Add milliliters to today's water tally. */
  addWater: (milliliters: number) => void;
  /** Reset today's water tally to zero. */
  resetWater: () => void;
}

const PERSIST_KEY = "verdure-meal-plan";

/**
 * Persisted store for the weekly meal plan and daily water intake. The plan is
 * the single source of truth that the dashboard, shopping list, and nutrition
 * aggregations all read from.
 */
export const useMealPlanStore = create<MealPlanState>()(
  persist(
    (set) => ({
      plan: createEmptyPlan(),
      waterMl: 0,
      waterDate: todayKey(),
      setMeal: (day, slot, recipeId) =>
        set((state) => ({
          plan: { ...state.plan, [day]: { ...state.plan[day], [slot]: recipeId } },
        })),
      clearSlot: (day, slot) =>
        set((state) => {
          const nextDay = { ...state.plan[day] };
          delete nextDay[slot];
          return { plan: { ...state.plan, [day]: nextDay } };
        }),
      clearDay: (day) =>
        set((state) => ({ plan: { ...state.plan, [day]: {} } })),
      clearWeek: () => set({ plan: createEmptyPlan() }),
      replacePlan: (plan) => set({ plan }),
      syncWaterDate: (today) =>
        set((state) =>
          state.waterDate === today
            ? state
            : { waterMl: 0, waterDate: today },
        ),
      addWater: (milliliters) =>
        set((state) => ({ waterMl: Math.max(0, state.waterMl + milliliters) })),
      resetWater: () => set({ waterMl: 0 }),
    }),
    { name: PERSIST_KEY },
  ),
);
