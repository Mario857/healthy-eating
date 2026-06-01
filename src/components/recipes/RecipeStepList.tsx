"use client";

import { ChefHat, X, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatMinutes } from "@/lib/helpers/format";
import type { RecipeStep } from "@/types/recipe";

export interface RecipeStepListProps {
  steps: RecipeStep[];
  isCookMode: boolean;
  currentStep: number;
  onEnter: () => void;
  onExit: () => void;
  onNext: () => void;
  onPrev: () => void;
}

/** A numbered chip for labelling steps in list view. */
function StepNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden
      className={mergeClassNames(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
        "bg-accent-soft text-accent-primary text-xs font-bold",
      )}
    >
      {n}
    </span>
  );
}

/**
 * Renders recipe steps either as a numbered list or in focused cook mode,
 * which shows one step at a time with Prev / Next navigation.
 */
export function RecipeStepList({
  steps,
  isCookMode,
  currentStep,
  onEnter,
  onExit,
  onNext,
  onPrev,
}: RecipeStepListProps) {
  const stepCount = steps.length;

  // Cook-mode view: single focused step
  const cookModeView = (() => {
    const step = steps[currentStep];
    const isFirst = currentStep === 0;
    const isLast = currentStep === stepCount - 1;

    const durationBadge = step.durationMinutes ? (
      <Badge
        label={formatMinutes(step.durationMinutes)}
        variant="info"
        size="sm"
        emoji="⏱"
      />
    ) : null;

    return (
      <Card variant="outline" padding="lg">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-text-muted">
            Step {currentStep + 1} of {stepCount}
          </span>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={X}
            onClick={onExit}
            aria-label="Exit cook mode"
          >
            Exit cook mode
          </Button>
        </div>

        <div className="mb-6 space-y-3">
          <div className="flex items-start gap-3">
            <StepNumber n={currentStep + 1} />
            <h3 className="text-lg font-semibold text-text-primary leading-snug">
              {step.title}
            </h3>
          </div>
          <p className="text-base text-text-secondary leading-relaxed pl-10">
            {step.description}
          </p>
          {durationBadge && <div className="pl-10">{durationBadge}</div>}
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-border-subtle">
          <Button
            variant="secondary"
            size="md"
            leftIcon={ChevronLeft}
            onClick={onPrev}
            disabled={isFirst}
            aria-label="Previous step"
          >
            Previous
          </Button>
          <div className="flex gap-1">
            {steps.map((_, i) => (
              <span
                key={i}
                aria-hidden
                className={mergeClassNames(
                  "h-1.5 rounded-full transition-all duration-150 ease-out",
                  i === currentStep
                    ? "w-4 bg-accent-primary"
                    : "w-1.5 bg-border-default",
                )}
              />
            ))}
          </div>
          <Button
            variant={isLast ? "secondary" : "primary"}
            size="md"
            rightIcon={isLast ? undefined : ChevronRight}
            onClick={onNext}
            disabled={isLast}
            aria-label="Next step"
          >
            {isLast ? "Done" : "Next"}
          </Button>
        </div>
      </Card>
    );
  })();

  // List view: all steps numbered
  const listView = (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold text-text-primary">Method</h2>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={ChefHat}
          onClick={onEnter}
          aria-label="Enter cook mode"
        >
          Cook mode
        </Button>
      </div>
      <ol className="space-y-5">
        {steps.map((step, index) => {
          const durationBadge = step.durationMinutes ? (
            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
              <Clock size={12} aria-hidden />
              {formatMinutes(step.durationMinutes)}
            </span>
          ) : null;

          return (
            <li key={index} className="flex gap-3">
              <StepNumber n={index + 1} />
              <div className="min-w-0 space-y-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-medium text-text-primary">{step.title}</h3>
                  {durationBadge}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );

  const view = isCookMode ? cookModeView : listView;

  return view;
}
