"use client";

import * as Switch from "@radix-ui/react-switch";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

export interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Accessible name for the switch. */
  label: string;
  disabled?: boolean;
}

/**
 * A boolean switch built on Radix for accessibility. Controlled via `checked`
 * and `onCheckedChange`.
 */
export function Toggle({
  checked,
  onCheckedChange,
  label,
  disabled = false,
}: ToggleProps) {
  return (
    <Switch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={label}
      className={mergeClassNames(
        "relative h-6 w-11 shrink-0 rounded-full",
        "transition-colors duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "disabled:opacity-50",
        "data-[state=checked]:bg-accent-primary data-[state=unchecked]:bg-border-strong",
      )}
    >
      <Switch.Thumb
        className={mergeClassNames(
          "block h-5 w-5 rounded-full bg-white shadow-sm",
          "transition-transform duration-150 ease-out",
          "translate-x-0.5 data-[state=checked]:translate-x-[22px]",
        )}
      />
    </Switch.Root>
  );
}
