import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

/** Visual emphasis of an icon-only button. */
export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";

/** Square size of an icon button. */
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  /** Accessible name — required since the button shows no text. */
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  primary:
    "bg-accent-primary text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed",
  secondary:
    "bg-bg-elevated text-text-primary border border-border-default hover:bg-bg-hover",
  ghost: "bg-transparent text-text-secondary hover:bg-bg-hover hover:text-text-primary",
  danger: "bg-danger-soft text-danger hover:bg-danger hover:text-white",
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  sm: "h-8 w-8 rounded-md",
  md: "h-10 w-10 rounded-lg",
  lg: "h-12 w-12 rounded-xl",
};

const ICON_SIZE: Record<IconButtonSize, number> = { sm: 16, md: 18, lg: 20 };

/**
 * A square, icon-only button. Always supply a `label` for screen readers.
 */
export function IconButton({
  icon: Icon,
  label,
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={mergeClassNames(
        "inline-flex items-center justify-center",
        "transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "disabled:pointer-events-none disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      <Icon size={ICON_SIZE[size]} aria-hidden />
    </button>
  );
}
