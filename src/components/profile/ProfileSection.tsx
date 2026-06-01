import type { ReactNode } from "react";
import { Card } from "@/components/shared/Card";

interface Props {
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * A titled card wrapper used to group related profile form fields.
 * Keeps the profile page tidy by enforcing consistent spacing and headings.
 */
export function ProfileSection({ title, description, children }: Props) {
  const descriptionNode = description ? (
    <p className="mt-0.5 text-sm text-text-secondary">{description}</p>
  ) : null;

  return (
    <Card variant="elevated" padding="lg">
      <div className="mb-5 border-b border-border-subtle pb-4">
        <h3 className="text-base font-semibold text-text-primary">{title}</h3>
        {descriptionNode}
      </div>
      <div className="space-y-5">{children}</div>
    </Card>
  );
}
