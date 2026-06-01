"use client";

import { Minus, Plus, Droplets } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProgressRing } from "@/components/shared/ProgressRing";
import { IconButton } from "@/components/shared/IconButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import { formatLiters } from "@/lib/helpers/format";
import { WATER_GLASS_ML } from "@/lib/constants/nutrition";

export interface WaterTrackerProps {
  /** Glasses logged so far today (whole number). */
  glasses: number;
  /** Daily target in glasses. */
  targetGlasses: number;
  /** Raw millilitres logged today, for the formatted volume display. */
  waterMl: number;
  /** Add one glass. */
  onAdd: () => void;
  /** Remove one glass (floors at zero). */
  onRemove: () => void;
}

/** Maximum number of drop indicators to render in the grid. */
const MAX_DROP_INDICATORS = 8;

/** Size (px) of the water progress ring. */
const WATER_RING_SIZE = 96;

/** Stroke width (px) for the water progress ring. */
const WATER_RING_STROKE = 9;

/** Icon size (px) for the drop indicators. */
const DROP_ICON_SIZE = 18;

/**
 * Water-intake tracker card with a progress ring, a litre label, +/- controls,
 * and a row of Droplets indicators to give a quick visual sense of progress.
 */
export function WaterTracker({
  glasses,
  targetGlasses,
  waterMl,
  onAdd,
  onRemove,
}: WaterTrackerProps) {
  const cappedIndicators = Math.min(targetGlasses, MAX_DROP_INDICATORS);
  const filledCount = Math.min(glasses, cappedIndicators);

  const dropIndicators = Array.from({ length: cappedIndicators }, (_, i) => {
    const isFilled = i < filledCount;
    return (
      <Droplets
        key={i}
        size={DROP_ICON_SIZE}
        aria-hidden
        className={mergeClassNames(
          "transition-all duration-150 ease-out",
          isFilled ? "text-macro-carbs" : "text-border-default",
        )}
      />
    );
  });

  const isAddDisabled = glasses >= targetGlasses;
  const isRemoveDisabled = glasses <= 0;

  return (
    <Card variant="elevated" padding="md">
      <SectionHeading title="Hydration" description="Daily water goal" className="mb-4" />
      <div className="flex items-center gap-6">
        <ProgressRing
          value={glasses}
          max={targetGlasses}
          accent="carbs"
          size={WATER_RING_SIZE}
          strokeWidth={WATER_RING_STROKE}
        >
          <span className="text-sm font-bold tabular-nums text-text-primary leading-none">
            {glasses}
          </span>
          <span className="text-xs text-text-muted leading-none">
            /{targetGlasses}
          </span>
        </ProgressRing>

        <div className="flex flex-1 flex-col gap-3">
          <div>
            <p className="text-2xl font-bold tabular-nums text-text-primary leading-none">
              {formatLiters(waterMl)}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              of {formatLiters(targetGlasses * WATER_GLASS_ML)} target
            </p>
          </div>

          <div className="flex flex-wrap gap-1">
            {dropIndicators}
          </div>

          <div className="flex items-center gap-2">
            <IconButton
              icon={Minus}
              label="Remove a glass of water"
              variant="secondary"
              size="sm"
              onClick={onRemove}
              disabled={isRemoveDisabled}
            />
            <IconButton
              icon={Plus}
              label="Add a glass of water"
              variant="primary"
              size="sm"
              onClick={onAdd}
              disabled={isAddDisabled}
            />
            <span className="ml-1 text-xs text-text-muted">
              {WATER_GLASS_ML} ml / glass
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
