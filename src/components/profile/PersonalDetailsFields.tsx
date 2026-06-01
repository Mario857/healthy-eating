"use client";

import { SegmentedControl } from "@/components/shared/SegmentedControl";
import { NumberStepper } from "@/components/shared/NumberStepper";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { BiologicalSex, UnitSystem } from "@/types/preferences";
import type { SexOption } from "@/hooks/useProfileForm";

/** A label + control row used throughout the personal details section. */
const FIELD_ROW_CLASS = "flex items-center justify-between gap-4";
const LABEL_CLASS = "text-sm font-medium text-text-secondary";

const UNIT_SYSTEM_OPTIONS: { value: UnitSystem; label: string }[] = [
  { value: "metric", label: "Metric" },
  { value: "imperial", label: "Imperial" },
];

export interface PersonalDetailsFieldsProps {
  name: string;
  onNameChange: (value: string) => void;
  sex: BiologicalSex;
  onSexChange: (value: BiologicalSex) => void;
  age: number;
  onAgeChange: (value: number) => void;
  ageStep: number;
  ageMin: number;
  ageMax: number;
  displayHeight: number;
  onHeightChange: (value: number) => void;
  heightUnitLabel: "cm" | "in";
  heightStep: number;
  heightMin: number;
  heightMax: number;
  displayWeight: number;
  onWeightChange: (value: number) => void;
  weightUnitLabel: "kg" | "lb";
  weightStep: number;
  weightMin: number;
  weightMax: number;
  unitSystem: UnitSystem;
  onUnitSystemChange: (value: UnitSystem) => void;
  sexOptions: SexOption[];
}

/**
 * Form fields for the "Personal details" profile section: name, sex, age,
 * height, weight, and the metric/imperial toggle.
 */
export function PersonalDetailsFields({
  name,
  onNameChange,
  sex,
  onSexChange,
  age,
  onAgeChange,
  ageStep,
  ageMin,
  ageMax,
  displayHeight,
  onHeightChange,
  heightUnitLabel,
  heightStep,
  heightMin,
  heightMax,
  displayWeight,
  onWeightChange,
  weightUnitLabel,
  weightStep,
  weightMin,
  weightMax,
  unitSystem,
  onUnitSystemChange,
  sexOptions,
}: PersonalDetailsFieldsProps) {
  const sexSegmentedOptions = sexOptions.map((o) => ({
    value: o.value,
    label: o.label,
  }));

  return (
    <div className="space-y-5">
      {/* Units */}
      <div className={FIELD_ROW_CLASS}>
        <label htmlFor="unit-system" className={LABEL_CLASS}>
          Units
        </label>
        <SegmentedControl
          options={UNIT_SYSTEM_OPTIONS}
          value={unitSystem}
          onChange={onUnitSystemChange}
          ariaLabel="Measurement system"
          size="sm"
        />
      </div>

      {/* Name */}
      <div className={FIELD_ROW_CLASS}>
        <label htmlFor="profile-name" className={LABEL_CLASS}>
          Name
        </label>
        <input
          id="profile-name"
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          aria-label="Your name"
          className={mergeClassNames(
            "h-9 w-44 rounded-lg border border-border-default bg-bg-inset px-3",
            "text-sm text-text-primary placeholder:text-text-muted",
            "transition-all duration-150 ease-out",
            "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-accent-primary",
          )}
          placeholder="Your name"
        />
      </div>

      {/* Sex */}
      <div className={FIELD_ROW_CLASS}>
        <span className={LABEL_CLASS}>Sex</span>
        <SegmentedControl
          options={sexSegmentedOptions}
          value={sex}
          onChange={onSexChange}
          ariaLabel="Biological sex"
          size="sm"
        />
      </div>

      {/* Age */}
      <div className={FIELD_ROW_CLASS}>
        <span className={LABEL_CLASS}>Age</span>
        <NumberStepper
          value={age}
          onChange={onAgeChange}
          step={ageStep}
          min={ageMin}
          max={ageMax}
          suffix=" yr"
          ariaLabel="Age in years"
        />
      </div>

      {/* Height */}
      <div className={FIELD_ROW_CLASS}>
        <span className={LABEL_CLASS}>Height</span>
        <NumberStepper
          value={displayHeight}
          onChange={onHeightChange}
          step={heightStep}
          min={heightMin}
          max={heightMax}
          suffix={` ${heightUnitLabel}`}
          ariaLabel={`Height in ${heightUnitLabel}`}
        />
      </div>

      {/* Weight */}
      <div className={FIELD_ROW_CLASS}>
        <span className={LABEL_CLASS}>Weight</span>
        <NumberStepper
          value={displayWeight}
          onChange={onWeightChange}
          step={weightStep}
          min={weightMin}
          max={weightMax}
          suffix={` ${weightUnitLabel}`}
          ariaLabel={`Weight in ${weightUnitLabel}`}
        />
      </div>
    </div>
  );
}
