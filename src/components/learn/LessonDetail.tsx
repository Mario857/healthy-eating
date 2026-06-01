"use client";

import Link from "next/link";
import { BookOpen, ArrowLeft, Clock, ListChecks } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { ACCENT_STYLES } from "@/lib/constants/theme";
import { TECHNIQUE_CATEGORY_META, DIFFICULTY_META } from "@/lib/constants/taxonomy";
import { formatMinutes } from "@/lib/helpers/format";
import { useLessonDetail } from "@/hooks/useLessonDetail";
import { LessonStepList } from "@/components/learn/LessonStepList";
import { KeyTakeaways } from "@/components/learn/KeyTakeaways";

const LEARN_PATH = "/learn";

interface Props {
  slug: string;
}

/**
 * Full lesson detail view — hero, progress, step checklist, and key takeaways.
 * Driven entirely by `useLessonDetail`; no logic lives in JSX.
 */
export function LessonDetail({ slug }: Props) {
  const {
    lesson,
    isLoading,
    completedSteps,
    toggleStep,
    completedCount,
    stepCount,
    progressPercent,
  } = useLessonDetail(slug);

  const backLink = (
    <Link
      href={LEARN_PATH}
      className={mergeClassNames(
        "inline-flex items-center gap-1.5 text-sm text-text-secondary",
        "transition-all duration-150 ease-out hover:text-text-primary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:rounded-sm",
      )}
    >
      <ArrowLeft size={15} aria-hidden />
      Cooking School
    </Link>
  );

  const loadingContent = <LoadingSpinner label="Loading lesson" />;

  const notFoundAction = (
    <Link
      href={LEARN_PATH}
      className={mergeClassNames(
        "inline-flex items-center justify-center font-medium",
        "h-8 px-3 text-sm gap-1.5 rounded-md",
        "bg-bg-elevated text-text-primary border border-border-default hover:bg-bg-hover",
        "transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
      )}
    >
      Browse lessons
    </Link>
  );

  const notFoundContent = (
    <EmptyState
      icon={BookOpen}
      title="Lesson not found"
      description="This lesson doesn't exist or may have moved."
      action={notFoundAction}
    />
  );

  if (isLoading) {
    return (
      <div className="space-y-4 p-6">
        {backLink}
        {loadingContent}
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="space-y-4 p-6">
        {backLink}
        {notFoundContent}
      </div>
    );
  }

  const accent = ACCENT_STYLES[lesson.accent];
  const category = TECHNIQUE_CATEGORY_META[lesson.category];
  const difficulty = DIFFICULTY_META[lesson.difficulty];

  const heroCard = (
    <Card variant="elevated" padding="none" className="overflow-hidden">
      <div
        className={mergeClassNames(
          "flex items-center justify-center text-6xl",
          "h-40",
          accent.bgSoft,
        )}
        aria-hidden
      >
        {lesson.emoji}
      </div>
      <div className="space-y-3 p-5">
        <h1 className="text-xl font-bold text-text-primary">{lesson.title}</h1>
        <p className="text-sm leading-relaxed text-text-secondary">
          {lesson.summary}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            label={category.label}
            variant="neutral"
            emoji={category.emoji}
          />
          <Badge label={difficulty.label} variant={difficulty.badge} />
          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
            <Clock size={13} aria-hidden />
            {formatMinutes(lesson.durationMinutes)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
            <ListChecks size={13} aria-hidden />
            {stepCount} steps
          </span>
        </div>
      </div>
    </Card>
  );

  const progressLabel = `${completedCount} of ${stepCount} steps complete`;

  const progressSection = (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>{progressLabel}</span>
        <span>{progressPercent}%</span>
      </div>
      <ProgressBar
        value={completedCount}
        max={stepCount}
        accent={lesson.accent}
        size="sm"
      />
    </div>
  );

  const browseMoreLink = (
    <Link
      href={LEARN_PATH}
      className={mergeClassNames(
        "inline-flex items-center gap-1.5 text-sm text-accent-primary",
        "transition-all duration-150 ease-out hover:text-accent-pressed",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:rounded-sm",
      )}
    >
      Browse more lessons
    </Link>
  );

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      {backLink}
      {heroCard}
      {progressSection}
      <section aria-label="Lesson steps">
        <LessonStepList
          steps={lesson.steps}
          completedSteps={completedSteps}
          onToggleStep={toggleStep}
        />
      </section>
      <KeyTakeaways takeaways={lesson.keyTakeaways} />
      <div className="pt-2 pb-4">{browseMoreLink}</div>
    </div>
  );
}
