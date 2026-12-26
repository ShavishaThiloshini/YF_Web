/**
 * Format a non-negative integer as at least two digits (e.g. 3 -> "03").
 */
export function formatTwoDigits(value) {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

/**
 * Compute remaining countdown parts until an ISO timestamp.
 * Handles invalid or past timestamps gracefully.
 */
export function getCountdownParts(targetIso, nowMs = Date.now()) {
  const targetMs = Date.parse(targetIso);

  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isInvalid: true };
  }

  const diffMs = targetMs - nowMs;

  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isInvalid: false };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isExpired: false, isInvalid: false };
}
