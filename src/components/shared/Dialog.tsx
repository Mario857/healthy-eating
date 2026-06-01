"use client";

import type { ReactNode } from "react";
import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { IconButton } from "@/components/shared/IconButton";
import { mergeClassNames } from "@/lib/helpers/mergeClassNames";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  /** Optional footer actions, aligned to the right. */
  footer?: ReactNode;
}

/**
 * A centered modal dialog built on Radix, with a title, body, and optional
 * footer. Handles overlay, focus trapping, and escape-to-close.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: DialogProps) {
  const descriptionNode = description ? (
    <RadixDialog.Description className="mt-1 text-sm text-text-secondary">
      {description}
    </RadixDialog.Description>
  ) : null;
  const footerNode = footer ? (
    <div className="mt-6 flex items-center justify-end gap-2">{footer}</div>
  ) : null;

  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay
          className={mergeClassNames(
            "fixed inset-0 z-50 bg-text-primary/30 backdrop-blur-sm",
            "data-[state=open]:animate-fade-in",
          )}
        />
        <RadixDialog.Content
          className={mergeClassNames(
            "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2",
            "max-h-[85vh] overflow-y-auto rounded-2xl border border-border-subtle bg-bg-elevated p-6 shadow-pop",
            "data-[state=open]:animate-fade-in",
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <RadixDialog.Title className="text-lg font-semibold text-text-primary">
                {title}
              </RadixDialog.Title>
              {descriptionNode}
            </div>
            <RadixDialog.Close asChild>
              <IconButton icon={X} label="Close dialog" size="sm" variant="ghost" />
            </RadixDialog.Close>
          </div>
          <div className="mt-5">{children}</div>
          {footerNode}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
