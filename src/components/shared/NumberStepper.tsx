import { Minus, Plus } from "lucide-react";
import { IconButton } from "@/components/shared/IconButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

export interface NumberStepperProps extends WithClassnames {
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  /** Unit shown after the value, e.g. "g". */
  suffix?: string;
  ariaLabel: string;
}

const DEFAULT_STEP = 1;
const DEFAULT_MIN = 0;
const DEFAULT_MAX = Number.MAX_SAFE_INTEGER;

/**
 * A compact -/+ stepper for adjusting a numeric value within bounds. Used for
 * ingredient portions and water amounts.
 */
export function NumberStepper({
  value,
  onChange,
  step = DEFAULT_STEP,
  min = DEFAULT_MIN,
  max = DEFAULT_MAX,
  suffix,
  ariaLabel,
  className,
}: NumberStepperProps) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next));
  const decrement = () => onChange(clamp(value - step));
  const increment = () => onChange(clamp(value + step));
  const display = suffix ? `${value}${suffix}` : `${value}`;

  return (
    <div
      className={mergeClassNames(
        "inline-flex items-center gap-1.5",
        className,
      )}
      role="group"
      aria-label={ariaLabel}
    >
      <IconButton
        icon={Minus}
        label="Decrease"
        size="sm"
        variant="secondary"
        onClick={decrement}
        disabled={value <= min}
      />
      <span className="min-w-14 text-center text-sm font-semibold tabular-nums text-text-primary">
        {display}
      </span>
      <IconButton
        icon={Plus}
        label="Increase"
        size="sm"
        variant="secondary"
        onClick={increment}
        disabled={value >= max}
      />
    </div>
  );
}
