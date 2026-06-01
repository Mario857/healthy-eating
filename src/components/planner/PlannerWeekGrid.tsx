"use client";

import { PlannerDayCard } from "@/components/planner/PlannerDayCard";
import type { WeekGridDay } from "@/hooks/useWeeklyPlanner";
import type { DayKey, MealSlot } from "@/types/planner";
import type { NutritionTargets } from "@/types/nutrition";

interface Props {
  weekGrid: WeekGridDay[];
  targets: NutritionTargets;
  onOpenPicker: (day: DayKey, slot: MealSlot) => void;
  onClearDay: (day: DayKey) => void;
}

/**
 * Renders the full seven-day week as a responsive grid of day cards.
 * Single column on mobile; two columns on xl screens.
 */
export function PlannerWeekGrid({
  weekGrid,
  targets,
  onOpenPicker,
  onClearDay,
}: Props) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {weekGrid.map(({ day, slots, dayNutrition }) => (
        <PlannerDayCard
          key={day}
          day={day}
          slots={slots}
          dayNutrition={dayNutrition}
          targets={targets}
          onOpenPicker={onOpenPicker}
          onClearDay={onClearDay}
        />
      ))}
    </div>
  );
}
