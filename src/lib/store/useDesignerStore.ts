import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DesignedMeal, DesignedMealItem } from "@/types/ingredient";
import { createId } from "@/lib/helpers/id";

interface DesignerState {
  items: DesignedMealItem[];
  savedMeals: DesignedMeal[];
  /** Add an ingredient at a starting portion; ignored if already present. */
  addIngredient: (ingredientId: string, grams: number) => void;
  /** Set the portion (grams) for an ingredient already in the meal. */
  setGrams: (ingredientId: string, grams: number) => void;
  /** Remove an ingredient from the working meal. */
  removeIngredient: (ingredientId: string) => void;
  /** Clear the working meal. */
  clearItems: () => void;
  /** Persist the current working meal under a name. */
  saveCurrentMeal: (name: string) => void;
  /** Delete a saved meal. */
  deleteMeal: (id: string) => void;
  /** Load a saved meal back into the working area for editing. */
  loadMeal: (id: string) => void;
}

const PERSIST_KEY = "verdure-designer";
const MIN_GRAMS = 1;

/**
 * Persisted store for the meal designer: the in-progress meal being assembled
 * plus the user's library of saved custom meals.
 */
export const useDesignerStore = create<DesignerState>()(
  persist(
    (set) => ({
      items: [],
      savedMeals: [],
      addIngredient: (ingredientId, grams) =>
        set((state) =>
          state.items.some((item) => item.ingredientId === ingredientId)
            ? state
            : { items: [...state.items, { ingredientId, grams }] },
        ),
      setGrams: (ingredientId, grams) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.ingredientId === ingredientId
              ? { ...item, grams: Math.max(MIN_GRAMS, grams) }
              : item,
          ),
        })),
      removeIngredient: (ingredientId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.ingredientId !== ingredientId,
          ),
        })),
      clearItems: () => set({ items: [] }),
      saveCurrentMeal: (name) =>
        set((state) => {
          if (state.items.length === 0) return state;
          const meal: DesignedMeal = {
            id: createId(),
            name: name.trim() || "Untitled meal",
            items: state.items,
            createdAt: Date.now(),
          };
          return { savedMeals: [meal, ...state.savedMeals], items: [] };
        }),
      deleteMeal: (id) =>
        set((state) => ({
          savedMeals: state.savedMeals.filter((meal) => meal.id !== id),
        })),
      loadMeal: (id) =>
        set((state) => {
          const meal = state.savedMeals.find((entry) => entry.id === id);
          return meal ? { items: meal.items.map((item) => ({ ...item })) } : state;
        }),
    }),
    { name: PERSIST_KEY },
  ),
);
