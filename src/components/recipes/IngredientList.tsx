import { Card } from "@/components/shared/Card";
import type { RecipeIngredient } from "@/types/recipe";

export interface IngredientListProps {
  ingredients: RecipeIngredient[];
  servings: number;
}

/**
 * A card listing all recipe ingredients with their quantities and optional
 * preparation notes.
 */
export function IngredientList({ ingredients, servings }: IngredientListProps) {
  return (
    <Card>
      <h2 className="mb-4 text-base font-semibold text-text-primary">
        Ingredients
        <span className="ml-2 text-sm font-normal text-text-muted">
          (serves {servings})
        </span>
      </h2>
      <ul className="space-y-2.5">
        {ingredients.map((item, index) => {
          const noteNode = item.note ? (
            <span className="text-text-muted"> — {item.note}</span>
          ) : null;

          return (
            <li
              key={index}
              className="flex items-baseline gap-2 text-sm text-text-secondary"
            >
              <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-accent-primary shrink-0" aria-hidden />
              <span>
                <span className="font-semibold text-text-primary">
                  {item.quantity}
                </span>{" "}
                {item.name}
                {noteNode}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
