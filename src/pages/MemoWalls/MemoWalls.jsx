import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Pin, Plus, Sparkles, Star, X } from 'lucide-react';
import { MemoCard } from '../../components/MemoCard';
import { MemoDetailModal } from '../../components/MemoDetailModal';
import { MemoForm } from '../../components/MemoForm';
import { sampleMemos } from '../../data/sampleMemos';

/**
 * Memo Walls (`/memo-walls`) — physical blue-white pinboard experience.
 * Supports adding, viewing, editing, and deleting memos.
 * Prototype state is client-side only; refreshing resets to sample memos.
 */
export function MemoWalls() {
  const [memos, setMemos] = useState(() => sampleMemos);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMemo, setEditingMemo] = useState(null);
  const [selectedMemo, setSelectedMemo] = useState(null);
  const [feedback, setFeedback] = useState('');

  const formAnchorRef = useRef(null);
  const createdObjectUrlsRef = useRef([]);
  const feedbackTimerRef = useRef(null);

  const revokeTrackedObjectUrl = (url) => {
    if (!url) return;
    const idx = createdObjectUrlsRef.current.indexOf(url);
    if (idx !== -1) {
      URL.revokeObjectURL(url);
      createdObjectUrlsRef.current.splice(idx, 1);
    }
  };

  // Release all memo image object URLs and timers when leaving the page
  useEffect(() => {
    const objectUrls = createdObjectUrlsRef.current;
    return () => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.length = 0;
    };
  }, []);

  const showFeedback = (message) => {
    setFeedback(message);
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback('');
    }, 5000);
  };

  const handleToggleAddForm = () => {
    if (isFormOpen) {
      setIsFormOpen(false);
      setEditingMemo(null);
    } else {
      setEditingMemo(null);
      setIsFormOpen(true);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingMemo(null);
  };

  const handleStartEdit = (memo) => {
    setSelectedMemo(null);
    setEditingMemo(memo);
    setIsFormOpen(true);
    window.setTimeout(() => {
      formAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSaveMemo = ({ memo_id, contributor_name, note_text, image_url, isNewImageUrl }) => {
    if (isNewImageUrl && image_url) {
      createdObjectUrlsRef.current.push(image_url);
    }

    if (memo_id) {
      const existing = memos.find((item) => item.memo_id === memo_id);
      if (existing?.image_url && existing.image_url !== image_url) {
        revokeTrackedObjectUrl(existing.image_url);
      }

      setMemos((prev) =>
        prev.map((item) =>
          item.memo_id === memo_id
            ? {
                ...item,
                contributor_name,
                note_text,
                image_url,
              }
            : item
        )
      );
      setEditingMemo(null);
      setIsFormOpen(false);
      showFeedback(`Memo updated! Thanks, ${contributor_name}.`);
      return;
    }

    const newMemo = {
      memo_id: `memo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      contributor_name,
      note_text,
      image_url,
      created_at: new Date().toISOString(),
    };

    setMemos((prev) => [newMemo, ...prev]);
    setIsFormOpen(false);
    showFeedback(`Pinned to the wall! Thanks for sharing, ${contributor_name}.`);
  };

  const handleDeleteMemo = (memoToDelete) => {
    revokeTrackedObjectUrl(memoToDelete.image_url);
    setMemos((prev) => prev.filter((item) => item.memo_id !== memoToDelete.memo_id));
    setSelectedMemo(null);

    if (editingMemo?.memo_id === memoToDelete.memo_id) {
      setEditingMemo(null);
      setIsFormOpen(false);
    }

    showFeedback(`Memo from ${memoToDelete.contributor_name} was removed.`);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12">
      {/* Page Header & + Add Memo CTA */}
      <div
        ref={formAnchorRef}
        className="flex scroll-mt-24 flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal-blue">
            <Pin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fellowship Noticeboard</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-royal-blue sm:text-4xl">
            Memo Walls
          </h1>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-royal-blue/75 sm:text-base">
            Pin a note, a favourite photo, or both to celebrate the moments we shared this year.
          </p>
        </div>

        <button
          type="button"
          aria-expanded={isFormOpen}
          aria-controls="add-memo-panel"
          onClick={handleToggleAddForm}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-royal-blue px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98]"
        >
          {isFormOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close Form</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Memo</span>
            </>
          )}
        </button>
      </div>

      {/* Expanding Inline Add / Edit Form */}
      <MemoForm
        isOpen={isFormOpen}
        initialMemo={editingMemo}
        onClose={handleCloseForm}
        onSubmit={handleSaveMemo}
      />

      {/* Success Feedback */}
      {feedback && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-2xl border border-soft-blue bg-white px-4 py-3 text-sm font-bold text-royal-blue shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-royal-blue-bright" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback('')}
            aria-label="Dismiss message"
            className="rounded-full p-1 text-royal-blue/65 hover:bg-icy-blue hover:text-royal-blue"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Physical Blue-White Pinboard Surface */}
      <section
        aria-label="Pinned fellowship memos"
        className="relative overflow-x-clip rounded-[2rem] border-[6px] border-white bg-[#DCE6FF] p-5 shadow-[inset_0_2px_12px_rgba(20,36,119,0.12),0_12px_32px_-16px_rgba(20,36,119,0.28)] sm:p-8 lg:p-10"
        style={{
          backgroundImage:
            'radial-gradient(rgba(20, 36, 119, 0.11) 1.25px, transparent 1.25px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Subtle decorative corner pinboard doodles */}
        <Star
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-royal-blue/20"
        />
        <Sparkles
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-royal-blue/20"
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-royal-blue shadow-xs">
            <Pin className="h-3.5 w-3.5 text-royal-blue-bright" aria-hidden="true" />
            <span>
              {memos.length} {memos.length === 1 ? 'memo' : 'memos'} pinned
            </span>
          </p>
          <p className="text-xs font-semibold text-royal-blue/65">
            Tap any note to view, edit, or delete it
          </p>
        </div>

        {memos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-royal-blue/20 bg-white/70 px-6 py-16 text-center">
            <Pin className="h-10 w-10 text-royal-blue/40" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-royal-blue">
              This board is waiting for its first memory!
            </h2>
            <p className="mt-1 max-w-md text-sm text-royal-blue/75">
              Select <strong>+ Add Memo</strong> above to pin a note or photo for everyone to see.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
            {memos.map((memo, index) => (
              <MemoCard
                key={memo.memo_id}
                memo={memo}
                index={index}
                onSelect={setSelectedMemo}
              />
            ))}
          </div>
        )}
      </section>

      <p className="text-center text-xs font-medium text-royal-blue/60">
        Prototype note: memos are stored in this browser session and reset when the page is
        refreshed.
      </p>

      {/* Expanded Memo Detail Modal (view / edit / delete) */}
      <MemoDetailModal
        memo={selectedMemo}
        onClose={() => setSelectedMemo(null)}
        onEdit={handleStartEdit}
        onDelete={handleDeleteMemo}
      />
    </div>
  );
}
