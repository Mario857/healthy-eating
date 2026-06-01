/** Supermarket sections used to group a shopping list for an efficient trip. */
export type Aisle =
  | "produce"
  | "protein"
  | "dairy"
  | "pantry"
  | "grains"
  | "frozen"
  | "other";

/**
 * A consolidated shopping-list line aggregated from the weekly plan, plus
 * any extra items the user adds by hand.
 */
export interface ShoppingItem {
  id: string;
  name: string;
  aisle: Aisle;
  /** Recipe titles that contributed this item, for context. */
  sources: string[];
  isManual: boolean;
}
