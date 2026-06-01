"use client";

import Link from "next/link";
import { CalendarPlus, UtensilsCrossed, Flame, Droplets } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";
import { TodayPlanCard } from "@/components/dashboard/TodayPlanCard";
import { WaterTracker } from "@/components/dashboard/WaterTracker";
import { SuggestionsRow } from "@/components/dashboard/SuggestionsRow";
import { StatTile } from "@/components/shared/StatTile";
import { Card } from "@/components/shared/Card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { NutritionSummary } from "@/components/shared/NutritionSummary";
import { RecipeCard } from "@/components/shared/RecipeCard";
import { Button } from "@/components/shared/Button";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories } from "@/lib/helpers/format";
import { DAY_META } from "@/lib/constants/planner";
import { MEAL_TYPE_ORDER } from "@/lib/constants/taxonomy";

/** Number of meal slots in a day — used to format the "planned" stat label. */
const TOTAL_MEAL_SLOTS = MEAL_TYPE_ORDER.length;

/**
 * Today / Dashboard page — the home screen of Verdure.
 * All data is sourced from `useDashboard`; this component is purely presentational.
 */
export default function DashboardPage() {
  const {
    greeting,
    name,
    todayKey,
    todaysMeals,
    todayNutrition,
    targets,
    waterMl,
    glasses,
    targetGlasses,
    addGlass,
    removeGlass,
    plannedCount,
    caloriesRemaining,
    recipeOfTheDay,
    suggestions,
    isLoading,
  } = useDashboard();

  const todayLabel = DAY_META[todayKey].label;

  const loadingView = <LoadingSpinner label="Loading your dashboard" className="py-32" />;

  const emptyPlanState = (
    <EmptyState
      icon={CalendarPlus}
      title="Nothing planned today"
      description="Add meals to your planner and your nutrition will appear here."
      action={
        <Link href="/planner">
          <Button variant="primary" size="md">
            Plan today
          </Button>
        </Link>
      }
    />
  );

  const recipeOfTheDaySection = recipeOfTheDay ? (
    <section aria-label="Recipe of the day">
      <SectionHeading
        title="Recipe of the day"
        description="A featured pick to inspire your next meal"
        className="mb-4"
      />
      <RecipeCard
        recipe={recipeOfTheDay}
        href={`/recipes/${recipeOfTheDay.slug}`}
        className="max-w-sm"
      />
    </section>
  ) : null;

  const suggestionsSection =
    suggestions.length > 0 ? (
      <SuggestionsRow title="You might like" recipes={suggestions} />
    ) : null;

  const nutritionSection =
    plannedCount > 0 ? (
      <Card variant="elevated" padding="md">
        <SectionHeading
          title="Daily nutrition"
          description="Based on your planned meals today"
          className="mb-6"
        />
        <NutritionSummary nutrition={todayNutrition} targets={targets} />
      </Card>
    ) : (
      emptyPlanState
    );

  const dashboardContent = (
    <div
      className={mergeClassNames(
        "space-y-8",
        "animate-fade-in",
      )}
    >
      {/* Greeting header */}
      <header>
        <p className="text-sm font-medium text-text-muted">{todayLabel}</p>
        <h1 className="mt-0.5 text-2xl font-bold text-text-primary">
          {greeting},{" "}
          <span className="text-accent-primary">{name}</span> 👋
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Here&apos;s how your day looks so far.
        </p>
      </header>

      {/* Stat tiles row */}
      <div className="grid gap-3 sm:grid-cols-3">
        <StatTile
          icon={UtensilsCrossed}
          title="Meals planned"
          value={`${plannedCount} / ${TOTAL_MEAL_SLOTS}`}
          sublabel="today"
          accent="calories"
        />
        <StatTile
          icon={Flame}
          title="Calories remaining"
          value={formatCalories(caloriesRemaining)}
          sublabel="kcal left"
          accent="protein"
        />
        <StatTile
          icon={Droplets}
          title="Water logged"
          value={`${glasses} glasses`}
          sublabel={`of ${targetGlasses} target`}
          accent="carbs"
        />
      </div>

      {/* Today's plan + nutrition: two-column on large screens */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TodayPlanCard todaysMeals={todaysMeals} todayLabel={todayLabel} />
        {nutritionSection}
      </div>

      {/* Water tracker */}
      <WaterTracker
        glasses={glasses}
        targetGlasses={targetGlasses}
        waterMl={waterMl}
        onAdd={addGlass}
        onRemove={removeGlass}
      />

      {/* Recipe of the day */}
      {recipeOfTheDaySection}

      {/* Suggestions */}
      {suggestionsSection}
    </div>
  );

  const pageContent = isLoading ? loadingView : dashboardContent;

  return (
    <main
      className={mergeClassNames(
        "mx-auto w-full max-w-5xl",
        "px-4 py-8 sm:px-6 lg:px-8",
      )}
    >
      {pageContent}
    </main>
  );
}
