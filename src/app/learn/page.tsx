"use client";

import { SearchX } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ChipButton } from "@/components/shared/ChipButton";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { LessonCard } from "@/components/learn/LessonCard";
import { useCookingSchool } from "@/hooks/useCookingSchool";
import { TECHNIQUE_CATEGORY_ORDER } from "@/lib/constants/techniqueCategories";
import { TECHNIQUE_CATEGORY_META } from "@/lib/constants/taxonomy";

const CATEGORY_ALL = "all" as const;
const LESSONS_GRID_CLASS =
  "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
const FEATURED_GRID_CLASS = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3";

/**
 * The Cooking School page — a filterable grid of lessons, with a featured row
 * at the top when the All filter is active.
 */
export default function LearnPage() {
  const {
    filteredLessons,
    featuredLessons,
    categoryFilter,
    setCategoryFilter,
    lessonCount,
    isLoading,
  } = useCookingSchool();

  const isShowingAll = categoryFilter === CATEGORY_ALL;
  const featuredIds = new Set(featuredLessons.map((l) => l.id));

  const remainingLessons = isShowingAll
    ? filteredLessons.filter((l) => !featuredIds.has(l.id))
    : filteredLessons;

  const filterChips = (
    <div
      role="group"
      aria-label="Filter by category"
      className="flex flex-wrap gap-2"
    >
      <ChipButton
        label="All"
        isActive={categoryFilter === CATEGORY_ALL}
        onClick={() => setCategoryFilter(CATEGORY_ALL)}
      />
      {TECHNIQUE_CATEGORY_ORDER.map((cat) => (
        <ChipButton
          key={cat}
          label={TECHNIQUE_CATEGORY_META[cat].label}
          emoji={TECHNIQUE_CATEGORY_META[cat].emoji}
          isActive={categoryFilter === cat}
          onClick={() => setCategoryFilter(cat)}
        />
      ))}
    </div>
  );

  const loadingContent = <LoadingSpinner label="Loading lessons" />;

  const emptyContent = (
    <EmptyState
      icon={SearchX}
      title="No lessons found"
      description="Try a different category to find what you're looking for."
    />
  );

  const featuredSection = isShowingAll && featuredLessons.length > 0 ? (
    <section aria-label="Featured lessons">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-text-muted">
        Featured
      </h2>
      <ul className={FEATURED_GRID_CLASS} aria-label="Featured lessons list">
        {featuredLessons.map((lesson) => (
          <li key={lesson.id}>
            <LessonCard
              lesson={lesson}
              href={`/learn/${lesson.slug}`}
              isFeatured
            />
          </li>
        ))}
      </ul>
    </section>
  ) : null;

  const allLessonsSection = remainingLessons.length > 0 ? (
    <section aria-label="All lessons">
      <ul className={LESSONS_GRID_CLASS} aria-label="Lessons list">
        {remainingLessons.map((lesson) => (
          <li key={lesson.id}>
            <LessonCard lesson={lesson} href={`/learn/${lesson.slug}`} />
          </li>
        ))}
      </ul>
    </section>
  ) : null;

  const bodyContent = (() => {
    if (isLoading) return loadingContent;
    if (filteredLessons.length === 0) return emptyContent;
    return (
      <div className="space-y-8">
        {featuredSection}
        {allLessonsSection}
      </div>
    );
  })();

  const description = isLoading
    ? "Loading the curriculum…"
    : `${lessonCount} ${lessonCount === 1 ? "lesson" : "lessons"}`;

  return (
    <div className="space-y-6 p-6">
      <SectionHeading
        title="Cooking School"
        description={description}
      />
      {filterChips}
      {bodyContent}
    </div>
  );
}
