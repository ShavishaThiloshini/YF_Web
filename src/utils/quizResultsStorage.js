/**
 * Temporary client-side localStorage adapter for Q&A Quiz results.
 *
 * IMPORTANT LIMITATION:
 * `localStorage` stores results ONLY in this browser on this device. It does
 * NOT synchronize results between different participants' phones or laptops.
 * Do NOT treat this as a shared live leaderboard.
 *
 * Keep this module boundary clean so these functions can be swapped for
 * async backend API / shared database calls in the future without changing
 * the quiz scoring or UI logic.
 */
export const QUIZ_RESULTS_STORAGE_KEY = 'yf_quiz_results_v1';

function sortNewestFirst(results) {
  return [...results].sort((a, b) => {
    const aTime = Date.parse(a.submittedAt ?? '') || 0;
    const bTime = Date.parse(b.submittedAt ?? '') || 0;
    return bTime - aTime;
  });
}

function isValidResultRecord(record) {
  return (
    record &&
    typeof record === 'object' &&
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.score === 'number' &&
    typeof record.total === 'number' &&
    typeof record.submittedAt === 'string'
  );
}

/**
 * Load all locally saved quiz results sorted newest-first.
 * Returns ONLY { id, name, score, total, submittedAt } — never participant answers.
 */
export function getQuizResults() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(QUIZ_RESULTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sortNewestFirst(parsed.filter(isValidResultRecord));
  } catch {
    return [];
  }
}

/**
 * Save a quiz result locally (deduplicated by `id` to guard against repeated submissions).
 * Never stores participant answers.
 */
export function saveQuizResult({ id, name, score, total, submittedAt }) {
  const cleanRecord = {
    id: id || `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: String(name ?? '').trim(),
    score: Number(score) || 0,
    total: Number(total) || 10,
    submittedAt: submittedAt || new Date().toISOString(),
  };

  const existing = getQuizResults();

  // Prevent duplicate entries if the same submission ID is saved more than once
  if (existing.some((item) => item.id === cleanRecord.id)) {
    return existing;
  }

  const nextResults = sortNewestFirst([cleanRecord, ...existing]);

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(QUIZ_RESULTS_STORAGE_KEY, JSON.stringify(nextResults));
    } catch {
      // Ignore quota / restricted-mode errors while still returning in-memory list
    }
  }

  return nextResults;
}
