"use client";

import { useMemo, useState } from "react";
import { useDesignerStore } from "@/lib/store/useDesignerStore";
import { useNutritionTargets } from "@/hooks/useNutritionTargets";
import { INGREDIENTS } from "@/lib/constants/ingredients";
import {
  scaleNutrition,
  sumNutrition,
  emptyNutrition,
} from "@/lib/helpers/nutrition";
import type { Ingredient, IngredientCategory } from "@/types/ingredient";
import type { NutritionFacts } from "@/types/nutrition";

/** A single ingredient row in the working meal with its scaled nutrition. */
export interface MealLine {
  ingredient: Ingredient;
  grams: number;
  nutrition: NutritionFacts;
}

/** A compact summary of a saved meal for the saved-meals list. */
export interface SavedMealSummary {
  id: string;
  name: string;
  calories: number;
  itemCount: number;
}

/** The full shape returned by `useMealDesigner`. */
export interface MealDesignerState {
  /** Lookup map from ingredient id to ingredient object. */
  ingredientsById: Map<string, Ingredient>;
  /** Current search term in the ingredient picker. */
  searchTerm: string;
  /** Active category filter; 'all' means no filter. */
  categoryFilter: IngredientCategory | "all";
  /** Ingredients visible under the current search + category filter. */
  filteredIngredients: Ingredient[];
  /** Set of ingredient ids currently added to the working meal. */
  addedIds: Set<string>;
  /** Ingredient rows in the working meal with computed per-line nutrition. */
  mealLines: MealLine[];
  /** Aggregated nutrition of the entire working meal. */
  mealNutrition: NutritionFacts;
  /** User's daily nutrition targets. */
  targets: ReturnType<typeof useNutritionTargets>;
  /** True when no ingredients have been added to the meal yet. */
  isEmpty: boolean;
  /** Whether the save-meal dialog is open. */
  isSaveOpen: boolean;
  /** Name being entered in the save dialog. */
  mealName: string;
  /** Pre-computed summaries of each saved meal. */
  savedMealSummaries: SavedMealSummary[];
  /** Add an ingredient to the working meal at its default portion. */
  addIngredient: (ingredient: Ingredient) => void;
  /** Update the gram weight of an ingredient already in the meal. */
  setGrams: (ingredientId: string, grams: number) => void;
  /** Remove an ingredient from the working meal. */
  removeIngredient: (ingredientId: string) => void;
  /** Clear all ingredients from the working meal. */
  clearItems: () => void;
  /** Open the save-meal dialog. */
  openSave: () => void;
  /** Close the save-meal dialog and reset the name input. */
  closeSave: () => void;
  /** Update the name input in the save dialog. */
  setMealName: (name: string) => void;
  /** Persist the current meal under the entered name then close the dialog. */
  confirmSave: () => void;
  /** Load a saved meal into the working area for editing. */
  loadMeal: (id: string) => void;
  /** Permanently delete a saved meal. */
  deleteMeal: (id: string) => void;
  /** Update the search term in the ingredient picker. */
  setSearchTerm: (term: string) => void;
  /** Update the active category filter. */
  setCategoryFilter: (category: IngredientCategory | "all") => void;
}

/**
 * Core hook for the Meal Designer page. Encapsulates all state, derived data,
 * and action handlers so the page and components remain logic-free.
 */
export function useMealDesigner(): MealDesignerState {
  const items = useDesignerStore((s) => s.items);
  const savedMeals = useDesignerStore((s) => s.savedMeals);
  const storeAddIngredient = useDesignerStore((s) => s.addIngredient);
  const storeSetGrams = useDesignerStore((s) => s.setGrams);
  const storeRemoveIngredient = useDesignerStore((s) => s.removeIngredient);
  const storeClearItems = useDesignerStore((s) => s.clearItems);
  const storeSaveCurrentMeal = useDesignerStore((s) => s.saveCurrentMeal);
  const storeDeleteMeal = useDesignerStore((s) => s.deleteMeal);
  const storeLoadMeal = useDesignerStore((s) => s.loadMeal);

  const targets = useNutritionTargets();

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    IngredientCategory | "all"
  >("all");
  const [isSaveOpen, setIsSaveOpen] = useState(false);
  const [mealName, setMealName] = useState("");

  const ingredientsById = useMemo<Map<string, Ingredient>>(() => {
    const map = new Map<string, Ingredient>();
    for (const ingredient of INGREDIENTS) {
      map.set(ingredient.id, ingredient);
    }
    return map;
  }, []);

  const filteredIngredients = useMemo<Ingredient[]>(() => {
    const term = searchTerm.trim().toLowerCase();
    return INGREDIENTS.filter((ing) => {
      const matchesSearch =
        term.length === 0 || ing.name.toLowerCase().includes(term);
      const matchesCategory =
        categoryFilter === "all" || ing.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categoryFilter]);

  const addedIds = useMemo<Set<string>>(
    () => new Set(items.map((item) => item.ingredientId)),
    [items],
  );

  const mealLines = useMemo<MealLine[]>(() => {
    return items.flatMap((item) => {
      const ingredient = ingredientsById.get(item.ingredientId);
      if (!ingredient) return [];
      return [
        {
          ingredient,
          grams: item.grams,
          nutrition: scaleNutrition(ingredient.nutritionPer100g, item.grams),
        },
      ];
    });
  }, [items, ingredientsById]);

  const mealNutrition = useMemo<NutritionFacts>(
    () => sumNutrition([emptyNutrition(), ...mealLines.map((l) => l.nutrition)]),
    [mealLines],
  );

  const isEmpty = items.length === 0;

  const savedMealSummaries = useMemo<SavedMealSummary[]>(() => {
    return savedMeals.map((meal) => {
      const calories = meal.items.reduce((total, item) => {
        const ingredient = ingredientsById.get(item.ingredientId);
        if (!ingredient) return total;
        return (
          total +
          scaleNutrition(ingredient.nutritionPer100g, item.grams).calories
        );
      }, 0);
      return {
        id: meal.id,
        name: meal.name,
        calories,
        itemCount: meal.items.length,
      };
    });
  }, [savedMeals, ingredientsById]);

  const addIngredient = (ingredient: Ingredient) => {
    storeAddIngredient(ingredient.id, ingredient.defaultPortionGrams);
  };

  const setGrams = (ingredientId: string, grams: number) => {
    storeSetGrams(ingredientId, grams);
  };

  const removeIngredient = (ingredientId: string) => {
    storeRemoveIngredient(ingredientId);
  };

  const clearItems = () => {
    storeClearItems();
  };

  const openSave = () => {
    setIsSaveOpen(true);
  };

  const closeSave = () => {
    setIsSaveOpen(false);
    setMealName("");
  };

  const confirmSave = () => {
    storeSaveCurrentMeal(mealName);
    setIsSaveOpen(false);
    setMealName("");
  };

  const loadMeal = (id: string) => {
    storeLoadMeal(id);
  };

  const deleteMeal = (id: string) => {
    storeDeleteMeal(id);
  };

  return {
    ingredientsById,
    searchTerm,
    categoryFilter,
    filteredIngredients,
    addedIds,
    mealLines,
    mealNutrition,
    targets,
    isEmpty,
    isSaveOpen,
    mealName,
    savedMealSummaries,
    addIngredient,
    setGrams,
    removeIngredient,
    clearItems,
    openSave,
    closeSave,
    setMealName,
    confirmSave,
    loadMeal,
    deleteMeal,
    setSearchTerm,
    setCategoryFilter,
  };
}
