import { formatTwoDigits } from '../../utils';

/**
 * Reusable progress bar for the 10-question written-answer Q&A Quiz.
 * Displays `01/10`-style numbering and a smooth progress bar.
 */
export function QuizProgress({ current, total }) {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(Math.max(1, current), safeTotal);
  const percent = Math.round((safeCurrent / safeTotal) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs font-bold text-royal-blue">
        <span>
          {formatTwoDigits(safeCurrent)}/{formatTwoDigits(safeTotal)}
        </span>
        <span>{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={safeCurrent}
        aria-valuemin={1}
        aria-valuemax={safeTotal}
        className="h-3 w-full overflow-hidden rounded-full bg-soft-blue"
      >
        <div
          className="h-full rounded-full bg-royal-blue transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
