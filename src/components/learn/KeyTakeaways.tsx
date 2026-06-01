import { Check } from "lucide-react";
import { Card } from "@/components/shared/Card";

export interface KeyTakeawaysProps {
  /** The list of takeaway strings to display. */
  takeaways: string[];
}

/**
 * A card summarising the key things a learner should remember from a lesson.
 * Each item is prefixed with a check icon in the accent color.
 */
export function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
  return (
    <Card variant="soft" padding="md">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">
        Key takeaways
      </h2>
      <ul className="space-y-2.5">
        {takeaways.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-primary">
              <Check size={12} aria-hidden />
            </span>
            <span className="text-sm text-text-primary">{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
