import type { ReactNode } from "react";
import Link from "next/link";
import { Clock, Flame } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES } from "@/lib/constants/theme";
import { DIET_TAG_META, DIFFICULTY_META } from "@/lib/constants/taxonomy";
import { formatCalories, formatMinutes } from "@/lib/helpers/format";
import type { Recipe } from "@/types/recipe";
import type { WithClassnames } from "@/types/common";

export interface RecipeCardProps extends WithClassnames {
  recipe: Recipe;
  /** When set, the card links here. */
  href?: string;
  /** When set (and no href), the card acts as a button. */
  onClick?: () => void;
  /** Optional element overlaid in the top-right of the emoji tile. */
  actionSlot?: ReactNode;
}

const MAX_VISIBLE_DIET_TAGS = 3;

/**
 * The canonical recipe summary card — emoji tile, title, summary, key stats,
 * and diet tags. Renders as a link, a button, or a static card depending on
 * the props supplied.
 */
export function RecipeCard({
  recipe,
  href,
  onClick,
  actionSlot,
  className,
}: RecipeCardProps) {
  const accent = ACCENT_STYLES[recipe.accent];
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const difficulty = DIFFICULTY_META[recipe.difficulty];
  const visibleTags = recipe.dietTags.slice(0, MAX_VISIBLE_DIET_TAGS);
  const actionNode = actionSlot ? (
    <div className="absolute right-2 top-2">{actionSlot}</div>
  ) : null;

  const content = (
    <Card
      padding="none"
      isInteractive={Boolean(href || onClick)}
      className="h-full overflow-hidden"
    >
      <div
        className={mergeClassNames(
          "relative flex h-28 items-center justify-center text-5xl",
          accent.bgSoft,
        )}
      >
        <span aria-hidden>{recipe.emoji}</span>
        {actionNode}
      </div>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <h3 className="line-clamp-1 font-semibold text-text-primary">
            {recipe.title}
          </h3>
          <p className="line-clamp-2 text-sm text-text-secondary">
            {recipe.summary}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden />
            {formatMinutes(totalMinutes)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Flame size={13} aria-hidden />
            {formatCalories(recipe.nutritionPerServing.calories)} kcal
          </span>
          <Badge
            label={difficulty.label}
            variant={difficulty.badge}
            size="sm"
            className="ml-auto"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <Badge key={tag} label={DIET_TAG_META[tag].label} size="sm" />
          ))}
        </div>
      </div>
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={mergeClassNames(
          "block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
          className,
        )}
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={mergeClassNames(
          "block w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
          className,
        )}
      >
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
