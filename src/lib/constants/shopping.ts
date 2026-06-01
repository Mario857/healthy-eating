import type { Aisle } from "@/types/shopping";

/**
 * Display metadata for each supermarket aisle — label and emoji used in
 * group headers throughout the shopping list UI.
 */
export const AISLE_META: Record<Aisle, { label: string; emoji: string }> = {
  produce: { label: "Produce", emoji: "🥦" },
  protein: { label: "Protein", emoji: "🥩" },
  dairy: { label: "Dairy", emoji: "🧀" },
  grains: { label: "Grains", emoji: "🌾" },
  pantry: { label: "Pantry", emoji: "🫙" },
  frozen: { label: "Frozen", emoji: "🧊" },
  other: { label: "Other", emoji: "🛒" },
};

/**
 * Canonical aisle ordering that mirrors a logical supermarket route —
 * fresh sections first, shelf-stable and frozen at the end.
 */
export const AISLE_ORDER: Aisle[] = [
  "produce",
  "protein",
  "dairy",
  "grains",
  "pantry",
  "frozen",
  "other",
];
