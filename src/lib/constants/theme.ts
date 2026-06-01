/** Accent identity keys shared by recipes, lessons, and macro encodings. */
export type AccentKey = "protein" | "carbs" | "fat" | "fiber" | "calories";

/**
 * Literal Tailwind class strings + raw CSS var per accent. Strings are written
 * out in full (never built dynamically) so Tailwind's compiler can see them.
 * `cssVar` is for inline SVG strokes/fills where a class can't apply.
 */
export const ACCENT_STYLES: Record<
  AccentKey,
  {
    text: string;
    bg: string;
    bgSoft: string;
    border: string;
    ring: string;
    cssVar: string;
  }
> = {
  protein: {
    text: "text-macro-protein",
    bg: "bg-macro-protein",
    bgSoft: "bg-macro-protein-soft",
    border: "border-macro-protein",
    ring: "ring-macro-protein",
    cssVar: "var(--color-macro-protein)",
  },
  carbs: {
    text: "text-macro-carbs",
    bg: "bg-macro-carbs",
    bgSoft: "bg-macro-carbs-soft",
    border: "border-macro-carbs",
    ring: "ring-macro-carbs",
    cssVar: "var(--color-macro-carbs)",
  },
  fat: {
    text: "text-macro-fat",
    bg: "bg-macro-fat",
    bgSoft: "bg-macro-fat-soft",
    border: "border-macro-fat",
    ring: "ring-macro-fat",
    cssVar: "var(--color-macro-fat)",
  },
  fiber: {
    text: "text-macro-fiber",
    bg: "bg-macro-fiber",
    bgSoft: "bg-macro-fiber-soft",
    border: "border-macro-fiber",
    ring: "ring-macro-fiber",
    cssVar: "var(--color-macro-fiber)",
  },
  calories: {
    text: "text-accent-primary",
    bg: "bg-accent-primary",
    bgSoft: "bg-accent-soft",
    border: "border-accent-primary",
    ring: "ring-accent-primary",
    cssVar: "var(--color-accent-primary)",
  },
};
