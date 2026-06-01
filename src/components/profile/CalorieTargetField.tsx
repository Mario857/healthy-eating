"use client";

import { Toggle } from "@/components/shared/Toggle";
import { NumberStepper } from "@/components/shared/NumberStepper";
import { formatCalories } from "@/lib/helpers/format";

export interface CalorieTargetFieldProps {
  hasCustomCalories: boolean;
  onToggleCustom: (on: boolean) => void;
  customValue: number | undefined;
  onCustomChange: (calories: number) => void;
  computedCalories: number;
  customCalorieStep: number;
  customCalorieMin: number;
  customCalorieMax: number;
}

/**
 * Toggle between the auto-computed calorie target and a manually specified one.
 * When the toggle is off, the computed value is shown as informational read-only text.
 * When on, a NumberStepper lets the user dial in their preferred target.
 */
export function CalorieTargetField({
  hasCustomCalories,
  onToggleCustom,
  customValue,
  onCustomChange,
  computedCalories,
  customCalorieStep,
  customCalorieMin,
  customCalorieMax,
}: CalorieTargetFieldProps) {
  const displayValue = customValue ?? computedCalories;

  const stepperNode = (
    <NumberStepper
      value={displayValue}
      onChange={onCustomChange}
      step={customCalorieStep}
      min={customCalorieMin}
      max={customCalorieMax}
      suffix=" kcal"
      ariaLabel="Custom daily calorie target"
    />
  );

  const readOnlyNode = (
    <p className="text-sm text-text-muted">
      <span className="font-semibold text-text-primary">
        {formatCalories(computedCalories)}
      </span>{" "}
      kcal/day — computed from your profile
    </p>
  );

  const controlNode = hasCustomCalories ? stepperNode : readOnlyNode;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-primary">
            Set my own calorie target
          </p>
          <p className="mt-0.5 text-xs text-text-muted">
            Override the auto-calculated value
          </p>
        </div>
        <Toggle
          checked={hasCustomCalories}
          onCheckedChange={onToggleCustom}
          label="Set my own calorie target"
        />
      </div>
      {controlNode}
    </div>
  );
}
