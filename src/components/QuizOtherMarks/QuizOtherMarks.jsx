import { ArrowLeft, Clock, Users } from 'lucide-react';

function formatSubmissionTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

/**
 * Other Marks panel — displays recent participant names and scores out of 10,
 * sorted newest-first. NEVER displays participants' answers.
 *
 * Prototype note: results shown here are stored locally in this browser (`localStorage`),
 * not synchronized across different devices.
 */
export function QuizOtherMarks({ results, currentResultId, headingRef, onBack }) {
  return (
    <section
      aria-labelledby="other-marks-heading"
      className="rounded-3xl border-2 border-soft-blue bg-white p-6 shadow-md sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-soft-blue pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-icy-blue px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal-blue">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Recent Marks</span>
          </span>
          <h2
            ref={headingRef}
            id="other-marks-heading"
            tabIndex={-1}
            className="mt-2 font-display text-2xl font-bold text-royal-blue focus:outline-none sm:text-3xl"
          >
            Other Marks
          </h2>
          <p className="mt-1 text-sm text-royal-blue/75">
            Most recent submissions on this device, newest first.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full bg-icy-blue px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>
      </div>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-silver-blue bg-icy-blue/50 px-6 py-12 text-center">
          <Users className="mx-auto h-9 w-9 text-royal-blue/40" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-semibold text-royal-blue">
            No marks saved yet
          </p>
          <p className="mt-1 text-sm text-royal-blue/70">
            Completed quiz scores on this device will appear here.
          </p>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {results.map((entry) => {
            const isCurrent = entry.id === currentResultId;
            return (
              <li
                key={entry.id}
                className={[
                  'flex items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 sm:px-5',
                  isCurrent
                    ? 'border-royal-blue-bright bg-soft-blue/55 shadow-xs'
                    : 'border-soft-blue bg-icy-blue/45',
                ].join(' ')}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-display text-base font-bold text-royal-blue sm:text-lg">
                      {entry.name}
                    </p>
                    {isCurrent && (
                      <span className="rounded-full bg-royal-blue px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        You
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-royal-blue/60">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{formatSubmissionTime(entry.submittedAt)}</span>
                  </p>
                </div>

                <div className="shrink-0 rounded-2xl bg-white px-4 py-2 text-center shadow-xs ring-1 ring-soft-blue">
                  <span className="font-display text-xl font-bold tabular-nums text-royal-blue sm:text-2xl">
                    {entry.score}
                  </span>
                  <span className="font-display text-sm font-semibold text-royal-blue/55">
                    /{entry.total}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-6 rounded-2xl bg-icy-blue/65 px-4 py-3 text-xs leading-relaxed text-royal-blue/70">
        Prototype note: Other Marks are stored locally in this browser (<code>localStorage</code>)
        and are not synced across different participants&apos; devices yet.
      </p>

      <div className="mt-6 flex justify-center border-t border-soft-blue pt-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-bright"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to My Result</span>
        </button>
      </div>
    </section>
  );
}
