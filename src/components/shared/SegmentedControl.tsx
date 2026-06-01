import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

/** One choice in a segmented control. */
export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string>
  extends WithClassnames {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name for the group. */
  ariaLabel: string;
  size?: "sm" | "md";
}

const SIZE_CLASSES = {
  sm: "h-8 text-xs",
  md: "h-10 text-sm",
} as const;

/**
 * A pill-group selector for mutually exclusive choices (e.g. unit system,
 * goal). Generic over the option value type for full type safety.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={mergeClassNames(
        "inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-bg-inset p-1",
        className,
      )}
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.value)}
            className={mergeClassNames(
              "inline-flex flex-1 items-center justify-center px-3 font-medium",
              "rounded-lg transition-all duration-150 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary",
              SIZE_CLASSES[size],
              isActive
                ? "bg-bg-elevated text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
