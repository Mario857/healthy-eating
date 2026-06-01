/**
 * Generate a unique identifier for client-created entities (saved meals,
 * manual shopping items). Uses the platform crypto UUID generator.
 */
export function createId(): string {
  return crypto.randomUUID();
}

/**
 * Convert arbitrary text into a stable, lowercase slug. Used to derive
 * deterministic ids for aggregated shopping items so their checked state
 * survives re-aggregation.
 */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The local-date key (YYYY-MM-DD) for "today", used for daily resets. */
export function todayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}
