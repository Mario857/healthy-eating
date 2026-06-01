"use client";

import { Dialog } from "@/components/shared/Dialog";
import { RecipeCard } from "@/components/shared/RecipeCard";
import type { Recipe } from "@/types/recipe";

/** Fallback title when no slot label is provided. */
const DEFAULT_SLOT_LABEL = "recipe";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Human-readable slot label, e.g. "Breakfast". */
  slotLabel: string | undefined;
  /** Recipes pre-filtered to the active slot and user allergens. */
  recipes: Recipe[];
  /** Called with the chosen recipe id when the user selects a card. */
  onChoose: (recipeId: string) => void;
}

/**
 * A dialog that lets the user pick a recipe for a specific meal slot.
 * Recipes are pre-filtered upstream to match the slot type and allergen safety.
 */
export function RecipePickerDialog({
  open,
  onOpenChange,
  slotLabel,
  recipes,
  onChoose,
}: Props) {
  const label = slotLabel ?? DEFAULT_SLOT_LABEL;
  const dialogTitle = `Choose a ${label}`;

  const emptyNote = recipes.length === 0 ? (
    <p className="text-sm text-text-muted">
      No matching recipes found. Try adjusting your allergen settings.
    </p>
  ) : null;

  const recipeGrid = recipes.length > 0 ? (
    // max-h and overflow-y are acceptable one-off values here: the dialog body
    // needs a constrained scroll area so the grid doesn't overflow the viewport.
    <div className="max-h-[60vh] overflow-y-auto">
      <div className="grid gap-4 sm:grid-cols-2">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onClick={() => onChoose(recipe.id)}
          />
        ))}
      </div>
    </div>
  ) : null;

  const bodyContent = recipes.length > 0 ? recipeGrid : emptyNote;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={dialogTitle}
      description={`Pick a ${label} recipe that fits your plan.`}
    >
      {bodyContent}
    </Dialog>
  );
}
