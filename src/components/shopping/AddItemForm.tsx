"use client";

import type { FormEvent } from "react";
import { Plus } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { ChipButton } from "@/components/shared/ChipButton";
import { AISLE_META, AISLE_ORDER } from "@/lib/constants/shopping";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { Aisle } from "@/types/shopping";

export interface AddItemFormProps {
  name: string;
  onNameChange: (name: string) => void;
  aisle: Aisle;
  onAisleChange: (aisle: Aisle) => void;
  onSubmit: () => void;
}

/**
 * A small form card for adding manual items to the shopping list.
 * Aisle selection uses pill chips so every option is immediately visible.
 */
export function AddItemForm({
  name,
  onNameChange,
  aisle,
  onAisleChange,
  onSubmit,
}: AddItemFormProps) {
  const isSubmitDisabled = name.trim().length === 0;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  const inputClassName = mergeClassNames(
    "h-10 flex-1 min-w-0 rounded-lg border border-border-default bg-bg-primary px-3",
    "text-sm text-text-primary placeholder:text-text-muted",
    "transition-all duration-150 ease-out",
    "focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent",
  );

  return (
    <Card padding="md">
      <form onSubmit={handleSubmit} noValidate>
        <p className="mb-3 text-sm font-semibold text-text-primary">
          Add an item
        </p>

        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. almond milk"
            aria-label="Item name"
            className={inputClassName}
            autoComplete="off"
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            leftIcon={Plus}
            disabled={isSubmitDisabled}
            aria-label="Add item to shopping list"
          >
            Add
          </Button>
        </div>

        <div
          role="group"
          aria-label="Aisle"
          className="flex flex-wrap gap-1.5"
        >
          {AISLE_ORDER.map((aisleOption) => {
            const meta = AISLE_META[aisleOption];
            return (
              <ChipButton
                key={aisleOption}
                label={meta.label}
                emoji={meta.emoji}
                isActive={aisle === aisleOption}
                onClick={() => onAisleChange(aisleOption)}
                aria-label={`Aisle: ${meta.label}`}
              />
            );
          })}
        </div>
      </form>
    </Card>
  );
}
