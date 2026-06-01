import type { ButtonHTMLAttributes } from "react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

export interface ChipButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  isActive?: boolean;
  /** Optional leading emoji or short glyph. */
  emoji?: string;
}

/**
 * A small pill-shaped toggle used for radio-group-style selectors and filters.
 * Toggle `isActive` to reflect selection state.
 */
export function ChipButton({
  label,
  isActive = false,
  emoji,
  className,
  type = "button",
  ...rest
}: ChipButtonProps) {
  const emojiNode = emoji ? (
    <span aria-hidden className="text-sm leading-none">
      {emoji}
    </span>
  ) : null;

  return (
    <button
      type={type}
      aria-pressed={isActive}
      className={mergeClassNames(
        "inline-flex items-center gap-1.5",
        "h-8 px-3.5",
        "text-sm font-medium whitespace-nowrap",
        "rounded-full border transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        isActive
          ? "bg-accent-primary text-accent-contrast border-accent-primary"
          : "bg-bg-elevated text-text-secondary border-border-default hover:bg-bg-hover hover:text-text-primary",
        className,
      )}
      {...rest}
    >
      {emojiNode}
      {label}
    </button>
  );
}
