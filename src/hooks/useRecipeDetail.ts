"use client";

import { useState } from "react";
import { useQueryRecipe } from "@/hooks/useQueryRecipe";
import { useMealPlanStore } from "@/lib/store/useMealPlanStore";
import type { DayKey, MealSlot } from "@/types/planner";
import { DAY_ORDER } from "@/lib/constants/planner";
import { MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";

/**
 * Drives the recipe detail page — loads the recipe, manages cook-mode step
 * navigation, and handles the "Add to planner" dialog interaction.
 */
export function useRecipeDetail(slug: string) {
  const { recipe, isRecipeLoading } = useQueryRecipe(slug);

  // Cook-mode state
  const [isCookMode, setIsCookMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Planner dialog state
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DayKey>(DAY_ORDER[0]);
  const [selectedSlot, setSelectedSlot] = useState<MealSlot>(MEAL_TYPE_ORDER[0]);

  const stepCount = recipe?.steps.length ?? 0;
  const totalMinutes = recipe ? recipe.prepMinutes + recipe.cookMinutes : 0;

  function enterCookMode() {
    setCurrentStep(0);
    setIsCookMode(true);
  }

  function exitCookMode() {
    setIsCookMode(false);
    setCurrentStep(0);
  }

  function nextStep() {
    setCurrentStep((prev) => Math.min(prev + 1, stepCount - 1));
  }

  function prevStep() {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }

  function openPlannerDialog() {
    setIsPlannerOpen(true);
  }

  function closePlannerDialog() {
    setIsPlannerOpen(false);
  }

  function addToPlan() {
    if (!recipe) return;
    useMealPlanStore.getState().setMeal(selectedDay, selectedSlot, recipe.id);
    setIsPlannerOpen(false);
  }

  return {
    recipe,
    isLoading: isRecipeLoading,
    totalMinutes,

    // Cook mode
    isCookMode,
    currentStep,
    stepCount,
    enterCookMode,
    exitCookMode,
    nextStep,
    prevStep,

    // Planner dialog
    isPlannerOpen,
    selectedDay,
    selectedSlot,
    openPlannerDialog,
    closePlannerDialog,
    setSelectedDay,
    setSelectedSlot,
    addToPlan,
  };
}
