import Link from "next/link";
import { Clock, ListChecks } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES } from "@/lib/constants/theme";
import { TECHNIQUE_CATEGORY_META, DIFFICULTY_META } from "@/lib/constants/taxonomy";
import { formatMinutes } from "@/lib/helpers/format";
import type { Lesson } from "@/types/lesson";
import type { WithClassnames } from "@/types/common";

export interface LessonCardProps extends WithClassnames {
  lesson: Lesson;
  /** Navigation target; when omitted the card renders as a static block. */
  href?: string;
  /** Renders a wider, more prominent layout for featured hero placement. */
  isFeatured?: boolean;
}

/**
 * A summary card for a single cooking-school lesson. Renders as an
 * accessible link when `href` is supplied. Use `isFeatured` to render the
 * hero variant on the lessons page.
 */
export function LessonCard({ lesson, href, isFeatured = false, className }: LessonCardProps) {
  const accent = ACCENT_STYLES[lesson.accent];
  const category = TECHNIQUE_CATEGORY_META[lesson.category];
  const difficulty = DIFFICULTY_META[lesson.difficulty];

  const emojiTile = (
    <div
      className={mergeClassNames(
        "flex items-center justify-center text-4xl",
        isFeatured ? "h-36 text-5xl" : "h-24",
        accent.bgSoft,
      )}
      aria-hidden
    >
      {lesson.emoji}
    </div>
  );

  const metaRow = (
    <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
      <Badge
        label={category.label}
        variant="neutral"
        size="sm"
        emoji={category.emoji}
      />
      <Badge
        label={difficulty.label}
        variant={difficulty.badge}
        size="sm"
      />
      <span className="inline-flex items-center gap-1 ml-auto">
        <Clock size={12} aria-hidden />
        {formatMinutes(lesson.durationMinutes)}
      </span>
      <span className="inline-flex items-center gap-1">
        <ListChecks size={12} aria-hidden />
        {lesson.steps.length} steps
      </span>
    </div>
  );

  const body = (
    <Card
      padding="none"
      isInteractive={Boolean(href)}
      className={mergeClassNames("h-full overflow-hidden", className)}
    >
      {emojiTile}
      <div className="space-y-2.5 p-4">
        <div className="space-y-1">
          <h3
            className={mergeClassNames(
              "font-semibold text-text-primary",
              isFeatured ? "text-base" : "line-clamp-1 text-sm",
            )}
          >
            {lesson.title}
          </h3>
          <p className="line-clamp-2 text-sm text-text-secondary">
            {lesson.summary}
          </p>
        </div>
        {metaRow}
      </div>
    </Card>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={mergeClassNames(
          "block rounded-2xl",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
        )}
      >
        {body}
      </Link>
    );
  }

  return <div>{body}</div>;
}
