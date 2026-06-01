"use client";

import * as RadixCheckbox from "@radix-ui/react-checkbox";
import { Check, Trash2 } from "lucide-react";
import { IconButton } from "@/components/shared/IconButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";
import type { ShoppingItemWithChecked } from "@/hooks/useShoppingList";

export interface ShoppingRowProps {
  item: ShoppingItemWithChecked;
  onToggle: (id: string) => void;
  onRemoveManual?: (id: string) => void;
}

/** How many sources to name before collapsing to "and N more". */
const MAX_NAMED_SOURCES = 2;

function buildSourceLabel(sources: string[]): string {
  if (sources.length === 0) return "";
  if (sources.length <= MAX_NAMED_SOURCES) return sources.join(", ");
  const named = sources.slice(0, MAX_NAMED_SOURCES).join(", ");
  const remaining = sources.length - MAX_NAMED_SOURCES;
  return `${named} and ${remaining} more`;
}

/**
 * A single row in the shopping list — accessible checkbox, item name, source
 * attribution, and an optional remove button for manual entries.
 */
export function ShoppingRow({ item, onToggle, onRemoveManual }: ShoppingRowProps) {
  const sourceLabel = buildSourceLabel(item.sources);

  const nameClassName = mergeClassNames(
    "flex-1 min-w-0 text-sm font-medium transition-all duration-150 ease-out",
    item.isChecked
      ? "line-through text-text-muted"
      : "text-text-primary",
  );

  const sourceClassName = mergeClassNames(
    "mt-0.5 text-xs transition-all duration-150 ease-out",
    item.isChecked ? "text-text-muted" : "text-text-secondary",
  );

  const checkboxIndicatorClassName = mergeClassNames(
    "flex h-5 w-5 shrink-0 items-center justify-center rounded",
    "border-2 transition-all duration-150 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-elevated",
    item.isChecked
      ? "bg-accent-primary border-accent-primary"
      : "border-border-default bg-bg-primary hover:border-accent-primary",
  );

  const sourceNode = sourceLabel ? (
    <p className={sourceClassName}>{sourceLabel}</p>
  ) : null;

  const removeNode =
    item.isManual && onRemoveManual ? (
      <IconButton
        icon={Trash2}
        label={`Remove ${item.name}`}
        variant="ghost"
        size="sm"
        onClick={() => onRemoveManual(item.id)}
      />
    ) : null;

  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <RadixCheckbox.Root
        id={`item-${item.id}`}
        checked={item.isChecked}
        onCheckedChange={() => onToggle(item.id)}
        aria-label={`Mark ${item.name} as ${item.isChecked ? "unchecked" : "checked"}`}
        className={checkboxIndicatorClassName}
      >
        <RadixCheckbox.Indicator>
          <Check size={12} className="text-accent-contrast" aria-hidden />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>

      <label
        htmlFor={`item-${item.id}`}
        className="flex flex-1 min-w-0 cursor-pointer flex-col"
      >
        <span className={nameClassName}>{item.name}</span>
        {sourceNode}
      </label>

      {removeNode}
    </div>
  );
}
