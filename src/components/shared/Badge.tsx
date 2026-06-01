import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { WithClassnames } from "@/types/common";

/** Semantic color of a badge. */
export type BadgeVariant =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info";

/** Badge size. */
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends WithClassnames {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  emoji?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-bg-inset text-text-secondary",
  accent: "bg-accent-soft text-accent-pressed",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "h-5 px-2 text-xs gap-1",
  md: "h-6 px-2.5 text-xs gap-1.5",
};

/**
 * A small inline status/label pill. Use for diet tags, difficulty, and other
 * compact metadata.
 */
export function Badge({
  label,
  variant = "neutral",
  size = "md",
  emoji,
  className,
}: BadgeProps) {
  const emojiNode = emoji ? <span aria-hidden>{emoji}</span> : null;

  return (
    <span
      className={mergeClassNames(
        "inline-flex items-center rounded-full font-medium whitespace-nowrap",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
    >
      {emojiNode}
      {label}
    </span>
  );
}
