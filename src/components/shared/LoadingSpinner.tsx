import { Loader2 } from "lucide-react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

export interface LoadingSpinnerProps extends WithClassnames {
  /** Accessible status label. */
  label?: string;
}

/**
 * A centered, accessible loading indicator for query/hydration boundaries.
 */
export function LoadingSpinner({
  label = "Loading",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={mergeClassNames(
        "flex items-center justify-center py-16 text-text-muted",
        className,
      )}
    >
      <Loader2 size={24} className="animate-spin" aria-hidden />
    </div>
  );
}
