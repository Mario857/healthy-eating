"use client";

import { Sparkles, Trash2 } from "lucide-react";
import { useWeeklyPlanner } from "@/hooks/useWeeklyPlanner";
import { PlannerWeekGrid } from "@/components/planner/PlannerWeekGrid";
import { RecipePickerDialog } from "@/components/planner/RecipePickerDialog";
import { Button } from "@/components/shared/Button";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories } from "@/lib/helpers/format";

/**
 * Weekly Planner page — displays a seven-day meal grid with auto-generate
 * and a per-slot recipe picker. All state lives in `useWeeklyPlanner`.
 */
export default function PlannerPage() {
  const {
    weekGrid,
    pickerRecipes,
    activeSlot,
    activeSlotLabel,
    openPicker,
    closePicker,
    chooseRecipe,
    generateWeek,
    clearWeek,
    clearDay,
    targets,
    weekCalories,
    isLoading,
  } = useWeeklyPlanner();

  const weekCaloriesLabel = `${formatCalories(weekCalories)} kcal planned this week`;

  const headerActions = (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        leftIcon={Trash2}
        onClick={clearWeek}
        aria-label="Clear all meals for the week"
      >
        Clear week
      </Button>
      <Button
        variant="primary"
        size="sm"
        leftIcon={Sparkles}
        onClick={generateWeek}
        aria-label="Auto-generate a varied weekly meal plan"
      >
        Auto-generate
      </Button>
    </div>
  );

  const loadingView = (
    <LoadingSpinner label="Loading recipes" className="py-32" />
  );

  const plannerContent = (
    <div className="space-y-6 animate-fade-in">
      <SectionHeading
        title="Weekly Planner"
        description={weekCaloriesLabel}
        action={headerActions}
      />
      <PlannerWeekGrid
        weekGrid={weekGrid}
        targets={targets}
        onOpenPicker={openPicker}
        onClearDay={clearDay}
      />
    </div>
  );

  const pageContent = isLoading ? loadingView : plannerContent;

  return (
    <main
      className={mergeClassNames(
        "mx-auto w-full max-w-5xl",
        "px-4 py-8 sm:px-6 lg:px-8",
      )}
    >
      {pageContent}
      <RecipePickerDialog
        open={activeSlot !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) closePicker();
        }}
        slotLabel={activeSlotLabel}
        recipes={pickerRecipes}
        onChoose={chooseRecipe}
      />
    </main>
  );
}
