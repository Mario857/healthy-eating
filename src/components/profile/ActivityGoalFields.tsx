"use client";

import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { ActivityLevel, WeightGoal } from "@/types/preferences";
import type { ActivityOption, GoalOption } from "@/hooks/useProfileForm";

export interface ActivityGoalFieldsProps {
  activityLevel: ActivityLevel;
  onActivityChange: (level: ActivityLevel) => void;
  goal: WeightGoal;
  onGoalChange: (goal: WeightGoal) => void;
  activityOptions: ActivityOption[];
  goalOptions: GoalOption[];
}

const OPTION_BASE_CLASS = mergeClassNames(
  "flex flex-col gap-0.5 rounded-xl border px-4 py-3",
  "cursor-pointer transition-all duration-150 ease-out",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary",
);

const OPTION_ACTIVE_CLASS = mergeClassNames(
  "border-accent-primary bg-accent-soft",
);

const OPTION_INACTIVE_CLASS = mergeClassNames(
  "border-border-subtle bg-bg-inset hover:bg-bg-hover",
);

/**
 * Selectable option rows for activity level and weight goal. Each row shows
 * a label and description; the active one is highlighted with the accent.
 */
export function ActivityGoalFields({
  activityLevel,
  onActivityChange,
  goal,
  onGoalChange,
  activityOptions,
  goalOptions,
}: ActivityGoalFieldsProps) {
  return (
    <div className="space-y-6">
      {/* Activity level */}
      <div>
        <p className="mb-3 text-sm font-medium text-text-secondary">
          Activity level
        </p>
        <div role="radiogroup" aria-label="Activity level" className="space-y-2">
          {activityOptions.map((option) => {
            const isSelected = option.value === activityLevel;
            const rowClass = mergeClassNames(
              OPTION_BASE_CLASS,
              isSelected ? OPTION_ACTIVE_CLASS : OPTION_INACTIVE_CLASS,
            );
            const labelClass = mergeClassNames(
              "text-sm font-semibold",
              isSelected ? "text-accent-pressed" : "text-text-primary",
            );
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={option.label}
                onClick={() => onActivityChange(option.value)}
                className={rowClass}
              >
                <span className={labelClass}>{option.label}</span>
                <span className="text-xs text-text-muted">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Weight goal */}
      <div>
        <p className="mb-3 text-sm font-medium text-text-secondary">Goal</p>
        <div role="radiogroup" aria-label="Weight goal" className="space-y-2">
          {goalOptions.map((option) => {
            const isSelected = option.value === goal;
            const rowClass = mergeClassNames(
              OPTION_BASE_CLASS,
              isSelected ? OPTION_ACTIVE_CLASS : OPTION_INACTIVE_CLASS,
            );
            const labelClass = mergeClassNames(
              "text-sm font-semibold",
              isSelected ? "text-accent-pressed" : "text-text-primary",
            );
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={option.label}
                onClick={() => onGoalChange(option.value)}
                className={rowClass}
              >
                <span className={labelClass}>{option.label}</span>
                <span className="text-xs text-text-muted">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
