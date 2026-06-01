import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Aisle, ShoppingItem } from "@/types/shopping";
import { createId } from "@/lib/helpers/id";

interface ShoppingState {
  /** Ids of items the user has ticked off (deterministic, survive re-aggregation). */
  checkedIds: string[];
  /** Extra items added by hand, beyond what the plan generates. */
  manualItems: ShoppingItem[];
  /** Toggle an item's checked state. */
  toggleChecked: (id: string) => void;
  /** Uncheck everything (e.g. starting a new shop). */
  clearChecked: () => void;
  /** Add a manual item to the list. */
  addManualItem: (name: string, aisle: Aisle) => void;
  /** Remove a manual item. */
  removeManualItem: (id: string) => void;
}

const PERSIST_KEY = "verdure-shopping";

/**
 * Persisted store for shopping-list interaction state. The list itself is
 * derived from the weekly plan; this store only holds what the user has
 * checked off and any manual additions.
 */
export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      checkedIds: [],
      manualItems: [],
      toggleChecked: (id) =>
        set((state) => ({
          checkedIds: state.checkedIds.includes(id)
            ? state.checkedIds.filter((checked) => checked !== id)
            : [...state.checkedIds, id],
        })),
      clearChecked: () => set({ checkedIds: [] }),
      addManualItem: (name, aisle) =>
        set((state) => {
          const trimmed = name.trim();
          if (trimmed.length === 0) return state;
          const item: ShoppingItem = {
            id: createId(),
            name: trimmed,
            aisle,
            sources: [],
            isManual: true,
          };
          return { manualItems: [...state.manualItems, item] };
        }),
      removeManualItem: (id) =>
        set((state) => ({
          manualItems: state.manualItems.filter((item) => item.id !== id),
          checkedIds: state.checkedIds.filter((checked) => checked !== id),
        })),
    }),
    { name: PERSIST_KEY },
  ),
);
