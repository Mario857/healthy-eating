"use client";

import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { ShoppingRow } from "@/components/shopping/ShoppingRow";
import { AISLE_META } from "@/lib/constants/shopping";
import type { ShoppingAisleGroup as ShoppingAisleGroupType } from "@/hooks/useShoppingList";

export interface ShoppingAisleGroupProps {
  group: ShoppingAisleGroupType;
  onToggle: (id: string) => void;
  onRemoveManual: (id: string) => void;
}

/**
 * A card containing all shopping items for one supermarket aisle, with an
 * emoji header, item count badge, and a list of `ShoppingRow`s.
 */
export function ShoppingAisleGroup({
  group,
  onToggle,
  onRemoveManual,
}: ShoppingAisleGroupProps) {
  const meta = AISLE_META[group.aisle];
  const checkedCount = group.items.filter((item) => item.isChecked).length;
  const badgeLabel =
    checkedCount > 0
      ? `${checkedCount} / ${group.items.length}`
      : `${group.items.length}`;
  const badgeVariant = checkedCount === group.items.length ? "success" : "neutral";

  return (
    <Card padding="none">
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border-subtle">
        <span aria-hidden className="text-lg leading-none">
          {meta.emoji}
        </span>
        <h3 className="flex-1 text-sm font-semibold text-text-primary">
          {meta.label}
        </h3>
        <Badge label={badgeLabel} variant={badgeVariant} size="sm" />
      </div>

      <ul aria-label={`${meta.label} items`}>
        {group.items.map((item, index) => {
          const isLast = index === group.items.length - 1;
          const dividerClass = isLast
            ? ""
            : "border-b border-border-subtle";
          return (
            <li key={item.id} className={dividerClass}>
              <ShoppingRow
                item={item}
                onToggle={onToggle}
                onRemoveManual={onRemoveManual}
              />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
