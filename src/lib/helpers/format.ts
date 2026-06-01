const MINUTES_PER_HOUR = 60;
const PERCENT_MAX = 100;
const PERCENT_MIN = 0;

/**
 * Round a number to a fixed number of decimal places.
 * @param value - The number to round.
 * @param decimals - Decimal places to keep (default 0).
 */
export function roundTo(value: number, decimals = 0): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/** Format an energy value as a whole-number kcal string, e.g. "420". */
export function formatCalories(calories: number): string {
  return `${Math.round(calories)}`;
}

/** Format a gram value rounded to a whole number, e.g. "32g". */
export function formatGrams(grams: number): string {
  return `${Math.round(grams)}g`;
}

/**
 * Format a duration in minutes as a friendly string.
 * @returns e.g. "25 min" or "1 h 10 min".
 */
export function formatMinutes(minutes: number): string {
  if (minutes < MINUTES_PER_HOUR) return `${minutes} min`;
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;
  if (rest === PERCENT_MIN) return `${hours} h`;
  return `${hours} h ${rest} min`;
}

/**
 * Clamp a 0–100 percentage into range and round it.
 * @returns An integer percentage between 0 and 100.
 */
export function clampPercent(value: number): number {
  return Math.min(PERCENT_MAX, Math.max(PERCENT_MIN, Math.round(value)));
}

/**
 * Express a value as a percentage of a target, clamped to 0–100.
 * @returns Integer completion percentage.
 */
export function toPercentOf(value: number, target: number): number {
  if (target <= PERCENT_MIN) return PERCENT_MIN;
  return clampPercent((value / target) * PERCENT_MAX);
}

/** Format milliliters as liters with one decimal, e.g. "1.5 L". */
export function formatLiters(milliliters: number): string {
  const MILLILITERS_PER_LITER = 1000;
  return `${roundTo(milliliters / MILLILITERS_PER_LITER, 1)} L`;
}
