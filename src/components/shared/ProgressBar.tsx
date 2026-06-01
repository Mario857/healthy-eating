import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES, type AccentKey } from "@/lib/constants/theme";
import { toPercentOf } from "@/lib/helpers/format";
import type { WithClassnames } from "@/types/common";

export interface ProgressBarProps extends WithClassnames {
  value: number;
  max: number;
  accent?: AccentKey;
  /** Bar thickness. */
  size?: "sm" | "md";
}

const HEIGHT_CLASSES: Record<NonNullable<ProgressBarProps["size"]>, string> = {
  sm: "h-1.5",
  md: "h-2.5",
};

/**
 * A horizontal progress bar showing `value / max`, capped at 100%.
 */
export function ProgressBar({
  value,
  max,
  accent = "calories",
  size = "md",
  className,
}: ProgressBarProps) {
  const percent = toPercentOf(value, max);

  return (
    <div
      className={mergeClassNames(
        "w-full overflow-hidden rounded-full bg-bg-inset",
        HEIGHT_CLASSES[size],
        className,
      )}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={mergeClassNames(
          "h-full rounded-full transition-all duration-500 ease-out",
          ACCENT_STYLES[accent].bg,
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
