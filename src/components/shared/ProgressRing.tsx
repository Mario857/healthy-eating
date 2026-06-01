import type { ReactNode } from "react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES, type AccentKey } from "@/lib/constants/theme";
import type { WithClassnames } from "@/types/common";

export interface ProgressRingProps extends WithClassnames {
  value: number;
  max: number;
  accent?: AccentKey;
  /** Outer diameter in pixels. */
  size?: number;
  strokeWidth?: number;
  /** Content rendered in the ring's center. */
  children?: ReactNode;
}

const DEFAULT_SIZE = 132;
const DEFAULT_STROKE = 12;
const FULL_CIRCLE = 1;

/**
 * A circular progress indicator. Fills clockwise from the top to show
 * `value / max`, with arbitrary content (numbers, labels) in the center.
 */
export function ProgressRing({
  value,
  max,
  accent = "calories",
  size = DEFAULT_SIZE,
  strokeWidth = DEFAULT_STROKE,
  children,
  className,
}: ProgressRingProps) {
  const fraction = max > 0 ? Math.min(FULL_CIRCLE, value / max) : 0;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (FULL_CIRCLE - fraction);

  return (
    <div
      className={mergeClassNames("relative inline-flex", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-bg-inset"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            stroke: ACCENT_STYLES[accent].cssVar,
            transition: "stroke-dashoffset 0.5s ease-out",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}
