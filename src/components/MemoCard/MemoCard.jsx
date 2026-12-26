import { useState } from 'react';
import { ImageOff, Sparkles } from 'lucide-react';

const ROTATION_CLASSES = [
  '-rotate-2',
  'rotate-1',
  '-rotate-1',
  'rotate-2',
  '-rotate-[1.5deg]',
  'rotate-[1.5deg]',
];

const PAPER_CLASSES = [
  'bg-white',
  'bg-[#F7FAFF]',
  'bg-[#FFFFFF]',
  'bg-[#F2F6FF]',
];

const PIN_COLOR_CLASSES = [
  'bg-royal-blue',
  'bg-royal-blue-bright',
  'bg-[#4A63C9]',
];

function formatMemoDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

/**
 * Physical pinned paper/photo memo card for the Memo Walls noticeboard.
 * Alternates pushpins and translucent tape strips with subtle rotations.
 */
export function MemoCard({ memo, index = 0, onSelect }) {
  const [imageFailed, setImageFailed] = useState(false);

  const rotationClass = ROTATION_CLASSES[index % ROTATION_CLASSES.length];
  const paperClass = PAPER_CLASSES[index % PAPER_CLASSES.length];
  const pinColorClass = PIN_COLOR_CLASSES[index % PIN_COLOR_CLASSES.length];
  const useTape = index % 3 === 1;
  const displayDate = formatMemoDate(memo.created_at);
  const hasImage = Boolean(memo.image_url);
  const hasNote = Boolean(memo.note_text);

  return (
    <button
      type="button"
      onClick={() => onSelect?.(memo)}
      aria-label={`View memo from ${memo.contributor_name}`}
      className={[
        'group relative flex w-full flex-col rounded-lg border border-soft-blue px-5 pb-5 pt-7 text-left shadow-[0_6px_18px_-6px_rgba(20,36,119,0.22)] transition-all duration-200',
        'hover:z-10 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_14px_26px_-10px_rgba(20,36,119,0.3)] focus-visible:z-10 focus-visible:rotate-0',
        paperClass,
        rotationClass,
      ].join(' ')}
    >
      {/* Pushpin or translucent washi tape attachment */}
      {useTape ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-sm border border-white/60 bg-soft-blue/85 shadow-sm"
        />
      ) : (
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white shadow-[0_3px_6px_rgba(20,36,119,0.35)]',
            pinColorClass,
          ].join(' ')}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/75" />
        </span>
      )}

      {/* Subtle corner sparkle on selected cards */}
      {index % 4 === 0 && (
        <Sparkles
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 text-silver-blue"
        />
      )}

      {hasImage && (
        <div className="mb-3.5 rounded-md border border-soft-blue bg-white p-1.5 shadow-inner">
          {imageFailed ? (
            <div className="flex aspect-4/3 w-full flex-col items-center justify-center gap-1 rounded bg-icy-blue text-xs font-semibold text-royal-blue/65">
              <ImageOff className="h-5 w-5" aria-hidden="true" />
              <span>Image unavailable</span>
            </div>
          ) : (
            <img
              src={memo.image_url}
              alt={`Shared memory by ${memo.contributor_name}`}
              onError={() => setImageFailed(true)}
              className="aspect-4/3 w-full rounded object-cover"
            />
          )}
        </div>
      )}

      {hasNote && (
        <p className="line-clamp-5 whitespace-pre-wrap break-words text-sm leading-relaxed text-royal-blue/90">
          {memo.note_text}
        </p>
      )}

      {/* Bottom scrapbook attribution strip */}
      <div className="mt-4 flex items-end justify-between gap-2 border-t border-dashed border-soft-blue pt-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-royal-blue">
            {memo.contributor_name}
          </p>
          {displayDate && (
            <p className="text-[11px] font-semibold text-royal-blue/55">{displayDate}</p>
          )}
        </div>
        <span className="shrink-0 rounded-full bg-icy-blue px-2.5 py-0.5 text-[11px] font-bold text-royal-blue/80 transition-colors group-hover:bg-royal-blue group-hover:text-white">
          Open
        </span>
      </div>
    </button>
  );
}
