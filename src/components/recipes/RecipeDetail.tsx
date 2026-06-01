"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Users,
  CalendarPlus,
} from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { ChipButton } from "@/components/shared/ChipButton";
import { Dialog } from "@/components/shared/Dialog";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { IngredientList } from "@/components/recipes/IngredientList";
import { RecipeStepList } from "@/components/recipes/RecipeStepList";
import { RecipeNutritionFacts } from "@/components/recipes/RecipeNutritionFacts";
import { useRecipeDetail } from "@/hooks/useRecipeDetail";
import { ACCENT_STYLES } from "@/lib/constants/theme";
import { DIFFICULTY_META, DIET_TAG_META, MEAL_TYPE_META, MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";
import { DAY_META, DAY_ORDER } from "@/lib/constants/planner";
import { formatMinutes } from "@/lib/helpers/format";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

export interface RecipeDetailProps {
  slug: string;
}

/**
 * Full recipe detail page — hero, ingredients, step-by-step method with
 * cook mode, nutrition facts, tips, and "Add to planner" dialog.
 */
export function RecipeDetail({ slug }: RecipeDetailProps) {
  const {
    recipe,
    isLoading,
    totalMinutes,
    isCookMode,
    currentStep,
    enterCookMode,
    exitCookMode,
    nextStep,
    prevStep,
    isPlannerOpen,
    selectedDay,
    selectedSlot,
    openPlannerDialog,
    closePlannerDialog,
    setSelectedDay,
    setSelectedSlot,
    addToPlan,
  } = useRecipeDetail(slug);

  const loadingView = <LoadingSpinner label="Loading recipe" />;

  const notFoundView = (
    <EmptyState
      icon={BookOpen}
      title="Recipe not found"
      description="This recipe doesn't exist or may have been removed."
      action={
        <Link href="/recipes">
          <Button variant="secondary" size="sm">
            Back to recipes
          </Button>
        </Link>
      }
    />
  );

  if (isLoading) return loadingView;
  if (!recipe) return notFoundView;

  const accent = ACCENT_STYLES[recipe.accent];
  const difficulty = DIFFICULTY_META[recipe.difficulty];

  // --- Hero stats row ---
  const statsRow = (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 text-sm text-text-muted">
        <Clock size={14} aria-hidden />
        {formatMinutes(totalMinutes)}
      </span>
      <span className="inline-flex items-center gap-1.5 text-sm text-text-muted">
        <Users size={14} aria-hidden />
        {recipe.servings} {recipe.servings === 1 ? "serving" : "servings"}
      </span>
      <Badge label={difficulty.label} variant={difficulty.badge} size="sm" />
      {recipe.dietTags.map((tag) => (
        <Badge key={tag} label={DIET_TAG_META[tag].label} size="sm" />
      ))}
    </div>
  );

  // --- Tips card (only when tips exist) ---
  const tipsCard = recipe.tips.length > 0 ? (
    <Card variant="soft">
      <h2 className="mb-3 text-base font-semibold text-text-primary">
        Tips & notes
      </h2>
      <ul className="space-y-2">
        {recipe.tips.map((tip, i) => (
          <li key={i} className="flex gap-2 text-sm text-text-secondary">
            <span aria-hidden className="text-accent-primary mt-0.5 shrink-0">•</span>
            {tip}
          </li>
        ))}
      </ul>
    </Card>
  ) : null;

  // --- Planner dialog content ---
  const plannerDialogContent = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-text-primary">Day</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select day">
          {DAY_ORDER.map((day) => (
            <ChipButton
              key={day}
              label={DAY_META[day].short}
              isActive={selectedDay === day}
              onClick={() => setSelectedDay(day)}
              aria-label={DAY_META[day].label}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-text-primary">Meal slot</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select meal slot">
          {MEAL_TYPE_ORDER.map((slot) => (
            <ChipButton
              key={slot}
              label={MEAL_TYPE_META[slot].label}
              emoji={MEAL_TYPE_META[slot].emoji}
              isActive={selectedSlot === slot}
              onClick={() => setSelectedSlot(slot)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const plannerDialogFooter = (
    <>
      <Button variant="ghost" size="sm" onClick={closePlannerDialog}>
        Cancel
      </Button>
      <Button variant="primary" size="sm" onClick={addToPlan}>
        Add to plan
      </Button>
    </>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      {/* Back navigation */}
      <Link
        href="/recipes"
        className={mergeClassNames(
          "inline-flex items-center gap-1.5 text-sm text-text-muted",
          "transition-all duration-150 ease-out hover:text-text-primary",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded",
        )}
        aria-label="Back to recipes"
      >
        <ArrowLeft size={15} aria-hidden />
        All recipes
      </Link>

      {/* Hero card */}
      <Card padding="none" className="overflow-hidden">
        <div
          className={mergeClassNames(
            "flex items-center justify-center py-12 text-7xl",
            accent.bgSoft,
          )}
          aria-hidden
        >
          {recipe.emoji}
        </div>
        <div className="space-y-3 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <h1 className="text-2xl font-bold text-text-primary">
                {recipe.title}
              </h1>
              <p className="text-text-secondary">{recipe.summary}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={CalendarPlus}
              onClick={openPlannerDialog}
              aria-label="Add recipe to meal planner"
            >
              Add to planner
            </Button>
          </div>
          {statsRow}
        </div>
      </Card>

      {/* Two-column layout on wider screens */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <IngredientList
            ingredients={recipe.ingredients}
            servings={recipe.servings}
          />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <RecipeStepList
            steps={recipe.steps}
            isCookMode={isCookMode}
            currentStep={currentStep}
            onEnter={enterCookMode}
            onExit={exitCookMode}
            onNext={nextStep}
            onPrev={prevStep}
          />
        </div>
      </div>

      {/* Nutrition + tips */}
      <RecipeNutritionFacts
        nutrition={recipe.nutritionPerServing}
        servings={recipe.servings}
      />
      {tipsCard}

      {/* Add to planner dialog */}
      <Dialog
        open={isPlannerOpen}
        onOpenChange={closePlannerDialog}
        title="Add to meal planner"
        description={`Choose when you'd like to cook ${recipe.title}.`}
        footer={plannerDialogFooter}
      >
        {plannerDialogContent}
      </Dialog>
    </div>
  );
}
