import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Pin, Save, Trash2, X } from 'lucide-react';
import {
  ALLOWED_IMAGE_TYPES,
  validateImageFile,
  validateMemoInput,
} from '../../utils/memoValidation';

/**
 * Expanding inline Add/Edit Memo form with EXACTLY three fields:
 * 1. Name (required)
 * 2. Memo Note (optional textarea)
 * 3. Image (optional file upload with preview)
 *
 * Action button: "Pin to Wall" (create) or "Save Changes" (edit).
 */
export function MemoForm({ isOpen, initialMemo = null, onClose, onSubmit }) {
  const isEditing = Boolean(initialMemo);

  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const nameInputRef = useRef(null);
  // Tracks ONLY newly created object URLs inside this form session (never the saved memo URL)
  const newPreviewUrlRef = useRef('');
  const submittedUrlRef = useRef(false);

  const revokeUnsavedPreview = () => {
    if (newPreviewUrlRef.current) {
      URL.revokeObjectURL(newPreviewUrlRef.current);
      newPreviewUrlRef.current = '';
    }
  };

  // Sync form state whenever opening, closing, or switching between Add / Edit memo
  useEffect(() => {
    if (isOpen) {
      revokeUnsavedPreview();
      submittedUrlRef.current = false;
      setName(initialMemo?.contributor_name ?? '');
      setNote(initialMemo?.note_text ?? '');
      setImageFile(null);
      setPreviewUrl('');
      setExistingImageUrl(initialMemo?.image_url ?? '');
      setErrors({});
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [isOpen, initialMemo]);

  // Clean up any unsubmitted newly created preview object URL on unmount
  useEffect(() => {
    return () => {
      if (newPreviewUrlRef.current && !submittedUrlRef.current) {
        URL.revokeObjectURL(newPreviewUrlRef.current);
      }
    };
  }, []);

  const clearSelectedImage = ({ revoke = true } = {}) => {
    if (revoke) {
      revokeUnsavedPreview();
    } else {
      newPreviewUrlRef.current = '';
    }
    setPreviewUrl('');
    setImageFile(null);
    setExistingImageUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const resetForm = ({ revokePreview = true } = {}) => {
    setName('');
    setNote('');
    setErrors({});
    clearSelectedImage({ revoke: revokePreview });
  };

  const handleCancel = () => {
    resetForm({ revokePreview: true });
    onClose?.();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      revokeUnsavedPreview();
      setPreviewUrl('');
      setImageFile(null);
      setErrors((prev) => ({ ...prev, image: undefined }));
      return;
    }

    const fileError = validateImageFile(file);
    if (fileError) {
      revokeUnsavedPreview();
      setPreviewUrl('');
      setImageFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setErrors((prev) => ({ ...prev, image: fileError, content: undefined }));
      return;
    }

    // Revoke only a previous unsaved preview (original memo URL remains safe until Save)
    revokeUnsavedPreview();

    const nextUrl = URL.createObjectURL(file);
    newPreviewUrlRef.current = nextUrl;
    setImageFile(file);
    setPreviewUrl(nextUrl);
    setExistingImageUrl('');
    setErrors((prev) => ({ ...prev, image: undefined, content: undefined }));
  };

  const handleRemoveImage = () => {
    clearSelectedImage({ revoke: true });
    setErrors((prev) => ({ ...prev, image: undefined }));
  };

  const displayedPreviewUrl = previewUrl || existingImageUrl;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const result = validateMemoInput({
      name,
      note,
      imageFile,
      hasExistingImage: Boolean(existingImageUrl),
    });

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setIsSubmitting(true);

    const hasNewImage = Boolean(newPreviewUrlRef.current);
    const finalImageUrl = hasNewImage
      ? newPreviewUrlRef.current
      : existingImageUrl || null;

    if (hasNewImage) {
      submittedUrlRef.current = true;
    }

    onSubmit?.({
      memo_id: initialMemo?.memo_id ?? null,
      contributor_name: result.trimmedName,
      note_text: result.trimmedNote || null,
      image_url: finalImageUrl,
      imageFile: imageFile ?? null,
      isNewImageUrl: hasNewImage,
      keepExistingImage: Boolean(existingImageUrl),
    });

    // Reset fields without revoking the transferred object URL
    resetForm({ revokePreview: false });
    submittedUrlRef.current = false;
    setIsSubmitting(false);
  };

  return (
    <div
      id="add-memo-panel"
      aria-hidden={!isOpen}
      className={[
        'grid transition-all duration-300 ease-out',
        isOpen
          ? 'visible grid-rows-[1fr] opacity-100'
          : 'pointer-events-none invisible grid-rows-[0fr] opacity-0',
      ].join(' ')}
    >
      <div className="overflow-hidden">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative mb-2 rounded-3xl border-2 border-soft-blue bg-white p-5 shadow-md sm:p-7"
        >
          {/* Decorative top tape accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-10 hidden h-4 w-20 -rotate-1 rounded-sm bg-soft-blue/90 sm:block"
          />

          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-royal-blue sm:text-2xl">
                {isEditing ? 'Edit Memory' : 'Add a Memory'}
              </h2>
              <p className="mt-1 text-xs font-medium text-royal-blue/70 sm:text-sm">
                {isEditing
                  ? 'Update the name, memo note, or image, then save your changes.'
                  : 'Enter your name, plus a memo note, a photo, or both.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCancel}
              aria-label={isEditing ? 'Close Edit Memo form' : 'Close Add Memo form'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-icy-blue text-royal-blue transition-colors hover:bg-soft-blue"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-5">
              {/* Field 1: Name (compulsory) */}
              <div>
                <label
                  htmlFor="memo-name"
                  className="mb-1.5 flex items-center gap-1 text-sm font-bold text-royal-blue"
                >
                  <span>Name</span>
                  <span className="text-royal-blue-bright" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  ref={nameInputRef}
                  id="memo-name"
                  name="name"
                  type="text"
                  required
                  disabled={!isOpen}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name || errors.content) {
                      setErrors((prev) => ({ ...prev, name: undefined, content: undefined }));
                    }
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'memo-name-error' : undefined}
                  className="w-full rounded-2xl border border-soft-blue bg-icy-blue/60 px-4 py-3 text-sm font-semibold text-royal-blue placeholder:text-royal-blue/45 focus:border-royal-blue-bright focus:bg-white"
                />
                {errors.name && (
                  <p id="memo-name-error" role="alert" className="mt-1.5 text-xs font-bold text-[#9E1F36]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Field 2: Memo Note (optional textarea) */}
              <div>
                <label
                  htmlFor="memo-note"
                  className="mb-1.5 flex items-center justify-between text-sm font-bold text-royal-blue"
                >
                  <span>Memo Note</span>
                  <span className="text-xs font-semibold text-royal-blue/55">Optional</span>
                </label>
                <textarea
                  id="memo-note"
                  name="note"
                  rows={4}
                  disabled={!isOpen}
                  value={note}
                  onChange={(event) => {
                    setNote(event.target.value);
                    if (errors.content) {
                      setErrors((prev) => ({ ...prev, content: undefined }));
                    }
                  }}
                  placeholder="Share a favourite memory, blessing, or thank-you note..."
                  className="w-full resize-y rounded-2xl border border-soft-blue bg-icy-blue/60 px-4 py-3 text-sm leading-relaxed text-royal-blue placeholder:text-royal-blue/45 focus:border-royal-blue-bright focus:bg-white"
                />
              </div>
            </div>

            {/* Field 3: Image (optional upload with preview) */}
            <div className="flex flex-col">
              <label
                htmlFor="memo-image"
                className="mb-1.5 flex items-center justify-between text-sm font-bold text-royal-blue"
              >
                <span>Image</span>
                <span className="text-xs font-semibold text-royal-blue/55">Optional</span>
              </label>

              <input
                ref={fileInputRef}
                id="memo-image"
                name="image"
                type="file"
                disabled={!isOpen}
                accept={ALLOWED_IMAGE_TYPES.join(',')}
                onChange={handleFileChange}
                aria-invalid={Boolean(errors.image)}
                aria-describedby={errors.image ? 'memo-image-error' : 'memo-image-help'}
                className="sr-only"
              />

              {displayedPreviewUrl ? (
                <div className="relative flex flex-1 flex-col rounded-2xl border border-soft-blue bg-icy-blue/50 p-3">
                  <img
                    src={displayedPreviewUrl}
                    alt="Selected memo upload preview"
                    className="h-44 w-full rounded-xl object-cover"
                  />
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-royal-blue/80">
                      {imageFile?.name ?? 'Current image'}
                    </p>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="memo-image"
                        className="cursor-pointer rounded-full bg-white px-3 py-1.5 text-xs font-bold text-royal-blue shadow-sm hover:bg-soft-blue"
                      >
                        Change
                      </label>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#9E1F36] shadow-sm hover:bg-[#FFF0F2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="memo-image"
                  className="flex min-h-44 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-silver-blue bg-icy-blue/55 px-4 py-6 text-center transition-colors hover:border-royal-blue-bright hover:bg-soft-blue/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-royal-blue shadow-sm">
                    <ImagePlus className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-sm font-bold text-royal-blue">
                    Click to upload a photo
                  </span>
                  <span id="memo-image-help" className="mt-1 text-xs text-royal-blue/65">
                    JPG, PNG, WebP, or GIF (max 5 MB)
                  </span>
                </label>
              )}

              {errors.image && (
                <p id="memo-image-error" role="alert" className="mt-1.5 text-xs font-bold text-[#9E1F36]">
                  {errors.image}
                </p>
              )}
            </div>
          </div>

          {errors.content && (
            <p
              role="alert"
              className="mt-4 rounded-2xl border border-[#F2C6CE] bg-[#FFF2F4] px-4 py-2.5 text-sm font-bold text-[#9E1F36]"
            >
              {errors.content}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-soft-blue pt-4">
            <button
              type="button"
              disabled={!isOpen}
              onClick={handleCancel}
              className="rounded-full bg-icy-blue px-5 py-2.5 text-sm font-bold text-royal-blue transition-colors hover:bg-soft-blue"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isOpen || isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-royal-blue-bright active:scale-[0.98] disabled:opacity-60"
            >
              {isEditing ? (
                <>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </>
              ) : (
                <>
                  <Pin className="h-4 w-4" aria-hidden="true" />
                  <span>Pin to Wall</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
