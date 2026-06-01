import type { DayKey } from "@/types/planner";

/** Display metadata for each day, in week order (Monday first). */
export const DAY_META: Record<DayKey, { label: string; short: string }> = {
  mon: { label: "Monday", short: "Mon" },
  tue: { label: "Tuesday", short: "Tue" },
  wed: { label: "Wednesday", short: "Wed" },
  thu: { label: "Thursday", short: "Thu" },
  fri: { label: "Friday", short: "Fri" },
  sat: { label: "Saturday", short: "Sat" },
  sun: { label: "Sunday", short: "Sun" },
};

/** Canonical week ordering. */
export const DAY_ORDER: DayKey[] = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
];

/** Maps JS `Date.getDay()` (0=Sun) to our day keys. */
export const JS_DAY_TO_KEY: DayKey[] = [
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
];
