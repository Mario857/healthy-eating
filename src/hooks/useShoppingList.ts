"use client";

import { useMemo, useState } from "react";
import { useQueryRecipes } from "@/hooks/useQueryRecipes";
import { useMealPlanStore } from "@/lib/store/useMealPlanStore";
import { useShoppingStore } from "@/lib/store/useShoppingStore";
import { DAY_ORDER } from "@/lib/constants/planner";
import { MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";
import { AISLE_ORDER } from "@/lib/constants/shopping";
import { inferAisle } from "@/lib/helpers/aisle";
import { slugify } from "@/lib/helpers/id";
import { toPercentOf } from "@/lib/helpers/format";
import type { Recipe } from "@/types/recipe";
import type { Aisle, ShoppingItem } from "@/types/shopping";

/** A group of shopping items belonging to the same aisle. */
export interface ShoppingAisleGroup {
  aisle: Aisle;
  items: ShoppingItemWithChecked[];
}

/** A `ShoppingItem` augmented with its current checked state. */
export interface ShoppingItemWithChecked extends ShoppingItem {
  isChecked: boolean;
}

/** All data the Shopping List page needs — zero logic in JSX. */
export interface ShoppingListData {
  /** Aisle groups in canonical order, empty aisles omitted. */
  groups: ShoppingAisleGroup[];
  /** Total number of items across all groups. */
  totalCount: number;
  /** Number of items the user has ticked off. */
  checkedCount: number;
  /** Completion percentage 0–100. */
  progressPercent: number;
  /** True when there are no plan items and no manual items. */
  isEmpty: boolean;
  /** True while the recipe library is still loading. */
  isLoading: boolean;
  /** Controlled value for the new-item name input. */
  newItemName: string;
  /** Controlled value for the new-item aisle selector. */
  newItemAisle: Aisle;
  setNewItemName: (name: string) => void;
  setNewItemAisle: (aisle: Aisle) => void;
  /** Validate, persist, and reset the add-item form. */
  submitNewItem: () => void;
  /** Toggle checked state for any item by id. */
  toggleChecked: (id: string) => void;
  /** Uncheck all items. */
  clearChecked: () => void;
  /** Remove a manual item by id. */
  removeManualItem: (id: string) => void;
}

const DEFAULT_AISLE: Aisle = "other";

/**
 * Aggregates the weekly meal plan into a grouped, deduped shopping list and
 * merges in any manually added items. All state and derived data are returned
 * ready for the page to render — no logic belongs in JSX.
 */
export function useShoppingList(): ShoppingListData {
  const { recipes, isRecipesLoading } = useQueryRecipes();
  const plan = useMealPlanStore((s) => s.plan);

  const checkedIds = useShoppingStore((s) => s.checkedIds);
  const manualItems = useShoppingStore((s) => s.manualItems);
  const toggleChecked = useShoppingStore((s) => s.toggleChecked);
  const clearChecked = useShoppingStore((s) => s.clearChecked);
  const addManualItem = useShoppingStore((s) => s.addManualItem);
  const removeManualItem = useShoppingStore((s) => s.removeManualItem);

  const [newItemName, setNewItemName] = useState("");
  const [newItemAisle, setNewItemAisle] = useState<Aisle>(DEFAULT_AISLE);

  // Build a fast id→recipe lookup so the plan traversal is O(1) per slot.
  const recipesById = useMemo<Map<string, Recipe>>(() => {
    const map = new Map<string, Recipe>();
    for (const recipe of recipes) {
      map.set(recipe.id, recipe);
    }
    return map;
  }, [recipes]);

  // Aggregate plan ingredients — merge duplicates by slugified name so
  // checked state survives re-aggregation across different plan states.
  const planItems = useMemo<ShoppingItem[]>(() => {
    const aggregate = new Map<
      string,
      { name: string; aisle: Aisle; sources: Set<string> }
    >();

    for (const day of DAY_ORDER) {
      const dayPlan = plan[day] ?? {};
      for (const slot of MEAL_TYPE_ORDER) {
        const recipeId = dayPlan[slot];
        if (recipeId === undefined) continue;
        const recipe = recipesById.get(recipeId);
        if (recipe === undefined) continue;

        for (const ingredient of recipe.ingredients) {
          const key = slugify(ingredient.name);
          const existing = aggregate.get(key);
          if (existing !== undefined) {
            existing.sources.add(recipe.title);
          } else {
            aggregate.set(key, {
              name: ingredient.name,
              aisle: inferAisle(ingredient.name),
              sources: new Set([recipe.title]),
            });
          }
        }
      }
    }

    return Array.from(aggregate.entries()).map(([id, entry]) => ({
      id,
      name: entry.name,
      aisle: entry.aisle,
      sources: Array.from(entry.sources),
      isManual: false,
    }));
  }, [plan, recipesById]);

  // Merge plan items + manual items then group by aisle in canonical order.
  const groups = useMemo<ShoppingAisleGroup[]>(() => {
    const checkedSet = new Set(checkedIds);
    const allItems: ShoppingItemWithChecked[] = [
      ...planItems,
      ...manualItems,
    ].map((item) => ({ ...item, isChecked: checkedSet.has(item.id) }));

    return AISLE_ORDER.reduce<ShoppingAisleGroup[]>((acc, aisle) => {
      const aisleItems = allItems.filter((item) => item.aisle === aisle);
      if (aisleItems.length > 0) {
        acc.push({ aisle, items: aisleItems });
      }
      return acc;
    }, []);
  }, [planItems, manualItems, checkedIds]);

  const totalCount = useMemo(
    () => groups.reduce((sum, g) => sum + g.items.length, 0),
    [groups],
  );

  const checkedCount = useMemo(
    () =>
      groups.reduce(
        (sum, g) => sum + g.items.filter((item) => item.isChecked).length,
        0,
      ),
    [groups],
  );

  const progressPercent = useMemo(
    () => toPercentOf(checkedCount, totalCount),
    [checkedCount, totalCount],
  );

  const isEmpty = totalCount === 0;

  const submitNewItem = () => {
    const trimmed = newItemName.trim();
    if (trimmed.length === 0) return;
    addManualItem(trimmed, newItemAisle);
    setNewItemName("");
  };

  return {
    groups,
    totalCount,
    checkedCount,
    progressPercent,
    isEmpty,
    isLoading: isRecipesLoading,
    newItemName,
    newItemAisle,
    setNewItemName,
    setNewItemAisle,
    submitNewItem,
    toggleChecked,
    clearChecked,
    removeManualItem,
  };
}
