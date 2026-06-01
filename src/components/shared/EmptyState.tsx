import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

export interface EmptyStateProps extends WithClassnames {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** Optional call-to-action, typically a Button. */
  action?: ReactNode;
}

/**
 * A friendly placeholder for empty lists and zero-states, with an icon,
 * message, and optional action.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const descriptionNode = description ? (
    <p className="mt-1 max-w-sm text-sm text-text-secondary">{description}</p>
  ) : null;
  const actionNode = action ? <div className="mt-5">{action}</div> : null;

  return (
    <div
      className={mergeClassNames(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-default bg-bg-primary px-6 py-12 text-center",
        className,
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent-primary">
        <Icon size={22} aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
      {descriptionNode}
      {actionNode}
    </div>
  );
}
