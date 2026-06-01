"use client";

import { useRouter } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/shared/Button";
import { AddItemForm } from "@/components/shopping/AddItemForm";
import { ShoppingAisleGroup } from "@/components/shopping/ShoppingAisleGroup";
import { useShoppingList } from "@/hooks/useShoppingList";

const PLANNER_HREF = "/planner";

/**
 * The Shopping List page — auto-generated from the weekly meal plan,
 * grouped by aisle, with manual item support and check-off interactions.
 */
export default function ShoppingPage() {
  const router = useRouter();

  const {
    groups,
    totalCount,
    checkedCount,
    isEmpty,
    isLoading,
    newItemName,
    newItemAisle,
    setNewItemName,
    setNewItemAisle,
    submitNewItem,
    toggleChecked,
    clearChecked,
    removeManualItem,
  } = useShoppingList();

  const uncheckAllButton = (
    <Button
      variant="ghost"
      size="sm"
      onClick={clearChecked}
      disabled={checkedCount === 0}
    >
      Uncheck all
    </Button>
  );

  const descriptionText = isLoading
    ? "Building your list…"
    : `${checkedCount} of ${totalCount} items checked`;

  const loadingContent = <LoadingSpinner label="Loading shopping list" />;

  const emptyContent = (
    <EmptyState
      icon={ShoppingBasket}
      title="Your list is empty"
      description="Plan some meals and your shopping list builds itself."
      action={
        <Button
          variant="primary"
          size="md"
          onClick={() => router.push(PLANNER_HREF)}
        >
          Go to Planner
        </Button>
      }
    />
  );

  const listContent = (
    <ul className="space-y-4" aria-label="Shopping list by aisle">
      {groups.map((group) => (
        <li key={group.aisle}>
          <ShoppingAisleGroup
            group={group}
            onToggle={toggleChecked}
            onRemoveManual={removeManualItem}
          />
        </li>
      ))}
    </ul>
  );

  const mainContent = (() => {
    if (isLoading) return loadingContent;
    if (isEmpty) return emptyContent;
    return listContent;
  })();

  return (
    <div className="space-y-6 p-6">
      <SectionHeading
        title="Shopping List"
        description={descriptionText}
        action={uncheckAllButton}
      />

      <ProgressBar
        value={checkedCount}
        max={totalCount > 0 ? totalCount : 1}
        accent="calories"
        size="sm"
      />

      <AddItemForm
        name={newItemName}
        onNameChange={setNewItemName}
        aisle={newItemAisle}
        onAisleChange={setNewItemAisle}
        onSubmit={submitNewItem}
      />

      {mainContent}
    </div>
  );
}
