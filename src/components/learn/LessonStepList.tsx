import { Check, Lightbulb } from "lucide-react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { LessonStep } from "@/types/lesson";

export interface LessonStepListProps {
  steps: LessonStep[];
  completedSteps: Set<number>;
  onToggleStep: (index: number) => void;
}

interface StepItemProps {
  step: LessonStep;
  index: number;
  isCompleted: boolean;
  onToggle: (index: number) => void;
}

function StepItem({ step, index, isCompleted, onToggle }: StepItemProps) {
  const stepNumber = index + 1;

  const tipNode = step.tip ? (
    <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-accent-soft px-3 py-2.5">
      <Lightbulb size={14} className="mt-0.5 shrink-0 text-accent-primary" aria-hidden />
      <p className="text-xs text-accent-pressed">{step.tip}</p>
    </div>
  ) : null;

  return (
    <li className="flex items-start gap-4">
      <button
        type="button"
        onClick={() => onToggle(index)}
        aria-label={isCompleted ? `Mark step ${stepNumber} incomplete` : `Mark step ${stepNumber} complete`}
        aria-pressed={isCompleted}
        className={mergeClassNames(
          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2",
          "transition-all duration-150 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
          isCompleted
            ? "border-accent-primary bg-accent-primary text-accent-contrast"
            : "border-border-default bg-bg-elevated text-transparent hover:border-accent-primary",
        )}
      >
        <Check size={14} aria-hidden />
      </button>
      <div className="min-w-0 flex-1 pb-6">
        <div className="flex items-baseline gap-2">
          <span className="shrink-0 text-xs font-semibold text-text-muted">
            {stepNumber}
          </span>
          <h3
            className={mergeClassNames(
              "text-sm font-semibold",
              isCompleted ? "text-text-muted line-through" : "text-text-primary",
            )}
          >
            {step.title}
          </h3>
        </div>
        <p
          className={mergeClassNames(
            "mt-1 text-sm leading-relaxed",
            isCompleted ? "text-text-muted" : "text-text-secondary",
          )}
        >
          {step.description}
        </p>
        {tipNode}
      </div>
    </li>
  );
}

/**
 * An ordered, checkable list of lesson steps. Completed steps receive a
 * done style (muted text + strikethrough) and the toggle button fills.
 */
export function LessonStepList({
  steps,
  completedSteps,
  onToggleStep,
}: LessonStepListProps) {
  return (
    <ol className="relative space-y-0" aria-label="Lesson steps">
      {steps.map((step, index) => (
        <StepItem
          key={step.title}
          step={step}
          index={index}
          isCompleted={completedSteps.has(index)}
          onToggle={onToggleStep}
        />
      ))}
    </ol>
  );
}
