/**
 * Shared prop helper for components that accept an optional className.
 * Extend it in component prop interfaces rather than re-declaring `className`.
 */
export interface WithClassnames {
  className?: string;
}
