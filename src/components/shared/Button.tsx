import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

/** Visual emphasis of a button. */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

/** Button size, controlling height, padding, and text size. */
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  isFullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-primary text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed shadow-sm",
  secondary:
    "bg-bg-elevated text-text-primary border border-border-default hover:bg-bg-hover",
  ghost: "bg-transparent text-text-secondary hover:bg-bg-hover hover:text-text-primary",
  danger: "bg-danger text-white hover:opacity-90 active:opacity-80 shadow-sm",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-12 px-6 text-base gap-2.5 rounded-xl",
};

const ICON_SIZE: Record<ButtonSize, number> = { sm: 15, md: 17, lg: 19 };

/**
 * The primary action element. Use variant and size props rather than ad-hoc
 * className overrides so buttons stay consistent across the app.
 */
export function Button({
  variant = "primary",
  size = "md",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  isFullWidth = false,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const iconSize = ICON_SIZE[size];
  const leftIconNode = LeftIcon ? <LeftIcon size={iconSize} aria-hidden /> : null;
  const rightIconNode = RightIcon ? (
    <RightIcon size={iconSize} aria-hidden />
  ) : null;

  return (
    <button
      type={type}
      className={mergeClassNames(
        "inline-flex items-center justify-center font-medium",
        "transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
        "disabled:pointer-events-none disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        isFullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {leftIconNode}
      {children}
      {rightIconNode}
    </button>
  );
}
