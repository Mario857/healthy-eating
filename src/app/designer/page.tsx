"use client";

import { Button } from "@/components/shared/Button";
import { Dialog } from "@/components/shared/Dialog";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { IngredientPicker } from "@/components/designer/IngredientPicker";
import { DesignedMealPanel } from "@/components/designer/DesignedMealPanel";
import { SavedMealsList } from "@/components/designer/SavedMealsList";
import { useMealDesigner } from "@/hooks/useMealDesigner";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

/**
 * Meal Designer page — build a custom meal from the ingredient database and
 * watch macros and calories update live. Meals can be saved for later re-use.
 */
export default function DesignerPage() {
  const {
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    filteredIngredients,
    addedIds,
    addIngredient,
    mealLines,
    mealNutrition,
    targets,
    isEmpty,
    setGrams,
    removeIngredient,
    clearItems,
    openSave,
    isSaveOpen,
    closeSave,
    mealName,
    setMealName,
    confirmSave,
    savedMealSummaries,
    loadMeal,
    deleteMeal,
  } = useMealDesigner();

  const saveDialogFooter = (
    <>
      <Button variant="ghost" size="sm" onClick={closeSave}>
        Cancel
      </Button>
      <Button
        variant="primary"
        size="sm"
        disabled={mealName.trim().length === 0}
        onClick={confirmSave}
        aria-label="Confirm save meal"
      >
        Save
      </Button>
    </>
  );

  return (
    <div className="space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <SectionHeading
        title="Meal Designer"
        description="Build a meal and watch the nutrition update live."
      />

      <div
        className={mergeClassNames(
          "grid gap-6",
          "lg:grid-cols-2",
        )}
      >
        <IngredientPicker
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          ingredients={filteredIngredients}
          addedIds={addedIds}
          onAdd={addIngredient}
        />

        <DesignedMealPanel
          mealLines={mealLines}
          mealNutrition={mealNutrition}
          targets={targets}
          isEmpty={isEmpty}
          onSetGrams={setGrams}
          onRemove={removeIngredient}
          onOpenSave={openSave}
          onClear={clearItems}
        />
      </div>

      <SavedMealsList
        savedMealSummaries={savedMealSummaries}
        onLoad={loadMeal}
        onDelete={deleteMeal}
      />

      <Dialog
        open={isSaveOpen}
        onOpenChange={(open) => {
          if (!open) closeSave();
        }}
        title="Save meal"
        description="Give your meal a name so you can find it later."
        footer={saveDialogFooter}
      >
        <input
          type="text"
          value={mealName}
          onChange={(e) => setMealName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && mealName.trim().length > 0) confirmSave();
          }}
          placeholder="e.g. Post-workout bowl"
          aria-label="Meal name"
          autoFocus
          className={mergeClassNames(
            "w-full rounded-lg border border-border-default bg-bg-inset",
            "px-3 py-2.5 text-sm text-text-primary",
            "placeholder:text-text-muted",
            "transition-all duration-150 ease-out",
            "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-elevated",
          )}
        />
      </Dialog>
    </div>
  );
}
