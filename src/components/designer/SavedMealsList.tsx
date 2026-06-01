"use client";

import { BookOpen, Trash2 } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { EmptyState } from "@/components/shared/EmptyState";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatCalories } from "@/lib/helpers/format";
import type { SavedMealSummary } from "@/hooks/useMealDesigner";

interface Props {
  savedMealSummaries: SavedMealSummary[];
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Bottom section of the Meal Designer page. Displays the user's saved meals
 * as a responsive grid of cards, each with load and delete actions.
 */
export function SavedMealsList({ savedMealSummaries, onLoad, onDelete }: Props) {
  const emptyNode = (
    <EmptyState
      icon={BookOpen}
      title="No saved meals yet"
      description="Build a meal and save it to find it here for quick re-use."
      className="mt-2"
    />
  );

  const gridNode = (
    <div
      className={mergeClassNames(
        "mt-4 grid gap-4",
        "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
      )}
    >
      {savedMealSummaries.map((summary) => {
        const itemLabel =
          summary.itemCount === 1 ? "1 ingredient" : `${summary.itemCount} ingredients`;

        return (
          <Card
            key={summary.id}
            variant="outline"
            padding="sm"
            className="flex flex-col gap-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-text-primary">
                {summary.name}
              </p>
              <p className="mt-0.5 text-xs text-text-muted">
                {itemLabel}
                <span className="mx-1.5 text-border-default">·</span>
                <span className="tabular-nums">
                  {formatCalories(summary.calories)} kcal
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                isFullWidth
                onClick={() => onLoad(summary.id)}
                aria-label={`Load meal: ${summary.name}`}
              >
                Load
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(summary.id)}
                aria-label={`Delete meal: ${summary.name}`}
              >
                <Trash2 size={14} aria-hidden />
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );

  const bodyNode = savedMealSummaries.length === 0 ? emptyNode : gridNode;

  return (
    <section aria-label="Saved meals">
      <SectionHeading title="Saved meals" />
      {bodyNode}
    </section>
  );
}
