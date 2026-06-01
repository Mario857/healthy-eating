import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve Tailwind conflicts.
 * `clsx` flattens conditional/array inputs; `twMerge` ensures later
 * Tailwind utilities win over earlier conflicting ones.
 * @param inputs - Class values (strings, conditionals, arrays).
 * @returns A single deduplicated className string.
 */
export function mergeClassNames(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
