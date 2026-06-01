"use client";

import { ChipButton } from "@/components/shared/ChipButton";

export interface PreferencePickerOption<T extends string> {
  value: T;
  label: string;
}

export interface PreferencePickerProps<T extends string> {
  options: PreferencePickerOption<T>[];
  selected: T[];
  onToggle: (value: T) => void;
  ariaLabel: string;
}

/**
 * A generic group of toggle ChipButtons for multi-select preferences.
 * Generic over the value type so callers stay fully type-safe.
 * Used for both diet tags and allergen exclusions on the profile page.
 */
export function PreferencePicker<T extends string>({
  options,
  selected,
  onToggle,
  ariaLabel,
}: PreferencePickerProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = selected.includes(option.value);
        return (
          <ChipButton
            key={option.value}
            label={option.label}
            isActive={isActive}
            onClick={() => onToggle(option.value)}
            aria-label={option.label}
          />
        );
      })}
    </div>
  );
}
