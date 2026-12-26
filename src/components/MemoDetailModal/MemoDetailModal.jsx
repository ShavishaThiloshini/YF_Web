import { useEffect, useRef, useState } from 'react';
import { ImageOff, Pencil, Sparkles, Trash2, X } from 'lucide-react';

function formatDetailedTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

/**
 * Expanded detail modal for inspecting, editing, or deleting a pinned memo.
 * Includes an inline two-step delete confirmation to prevent accidental removal.
 */
export function MemoDetailModal({ memo, onClose, onEdit, onDelete }) {
  const closeButtonRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setConfirmingDelete(false);
  }, [memo?.memo_id]);

  useEffect(() => {
    if (!memo) return undefined;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [memo, onClose]);

  if (!memo) return null;

  const formattedDate = formatDetailedTimestamp(memo.created_at);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="memo-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-royal-blue/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <article
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border-2 border-soft-blue bg-white p-6 shadow-2xl sm:p-8"
      >
        {/* Decorative top pushpin */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-royal-blue shadow-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
        </span>

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal-blue/65">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pinned Memory</span>
            </p>
            <h2
              id="memo-detail-title"
              className="mt-1 break-words font-display text-2xl font-bold text-royal-blue"
            >
              {memo.contributor_name}
            </h2>
            {formattedDate && (
              <p className="mt-0.5 text-xs font-semibold text-royal-blue/55">{formattedDate}</p>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close memo details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-icy-blue text-royal-blue transition-colors hover:bg-soft-blue"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {memo.image_url && (
          <div className="mt-5 rounded-xl border border-soft-blue bg-icy-blue/40 p-2">
            {imageFailed ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg bg-icy-blue text-sm font-semibold text-royal-blue/65">
                <ImageOff className="h-6 w-6" aria-hidden="true" />
                <span>Image could not be loaded.</span>
              </div>
            ) : (
              <img
                src={memo.image_url}
                alt={`Shared memory photo by ${memo.contributor_name}`}
                onError={() => setImageFailed(true)}
                className="max-h-[50vh] w-full rounded-lg object-contain"
              />
            )}
          </div>
        )}

        {memo.note_text && (
          <div className="mt-5 rounded-2xl border border-dashed border-soft-blue bg-icy-blue/45 p-4 sm:p-5">
            <p className="whitespace-pre-wrap break-words text-base leading-relaxed text-royal-blue">
              {memo.note_text}
            </p>
          </div>
        )}

        {confirmingDelete ? (
          <div
            role="alert"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F2C6CE] bg-[#FFF2F4] px-4 py-3"
          >
            <p className="text-sm font-bold text-[#9E1F36]">
              Delete this memo from the wall?
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-royal-blue shadow-xs hover:bg-icy-blue"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onDelete?.(memo)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B4233C] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#9E1F36]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Yes, Delete</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-soft-blue pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onEdit?.(memo)}
                className="inline-flex items-center gap-1.5 rounded-full bg-icy-blue px-4 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2F4] px-4 py-2.5 text-sm font-bold text-[#9E1F36] transition-colors hover:bg-[#FFE2E7]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-royal-blue-bright"
            >
              Close
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
