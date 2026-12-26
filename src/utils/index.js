/**
 * Format a non-negative integer as at least two digits (e.g. 3 -> "03").
 */
export function formatTwoDigits(value) {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
