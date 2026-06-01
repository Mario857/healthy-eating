import type { ReactNode } from "react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

export interface SectionHeadingProps extends WithClassnames {
  title: string;
  description?: string;
  /** Optional trailing element, e.g. a "see all" link or action button. */
  action?: ReactNode;
}

/**
 * A consistent section header: a title with optional description and a
 * trailing action aligned to the right.
 */
export function SectionHeading({
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  const descriptionNode = description ? (
    <p className="mt-0.5 text-sm text-text-secondary">{description}</p>
  ) : null;
  const actionNode = action ? <div className="shrink-0">{action}</div> : null;

  return (
    <div
      className={mergeClassNames(
        "flex items-end justify-between gap-4",
        className,
      )}
    >
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
        {descriptionNode}
      </div>
      {actionNode}
    </div>
  );
}
