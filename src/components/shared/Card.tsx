import type { HTMLAttributes } from "react";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

/** Surface treatment of a card. */
export type CardVariant = "elevated" | "outline" | "soft";

/** Inner padding scale. */
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  /** Apply hover affordance for clickable cards. */
  isInteractive?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  elevated: "bg-bg-elevated border border-border-subtle shadow-card",
  outline: "bg-bg-elevated border border-border-default",
  soft: "bg-bg-inset border border-transparent",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-6",
};

/**
 * A rounded container surface. Compose content directly inside it — avoid
 * adding wrapper divs that serve no layout purpose.
 */
export function Card({
  variant = "elevated",
  padding = "md",
  isInteractive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={mergeClassNames(
        "rounded-2xl",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        isInteractive &&
          "transition-all duration-150 ease-out hover:shadow-raised hover:-translate-y-0.5 cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
