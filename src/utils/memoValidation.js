/**
 * Prototype client-side validation rules for Memo Walls
 * (01_PRD.md §4, 02_TRD.md §5, 03_APP_FLOW.md §5).
 *
 * NOTE: Production deployment must also enforce validation, file type/size
 * limits, and moderation on the server (`02_TRD.md` §8).
 */
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB prototype limit (confirm for production)

/**
 * Validate an optional uploaded image file.
 * Returns an error string, or '' when valid.
 */
export function validateImageFile(file) {
  if (!file) return '';

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Please choose a valid image file (JPG, PNG, WebP, or GIF).';
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'Image is too large. Please upload an image under 5 MB.';
  }

  return '';
}

/**
 * Validate the three Memo Walls form fields.
 * - Valid:   name + note | name + image | name + note + image
 * - Invalid: missing/blank name | name only | invalid image
 */
export function validateMemoInput({ name, note, imageFile, hasExistingImage = false }) {
  const trimmedName = (name ?? '').trim();
  const trimmedNote = (note ?? '').trim();
  const errors = {};

  if (!trimmedName) {
    errors.name = 'Please enter your name before pinning a memo.';
  }

  const imageError = validateImageFile(imageFile);
  if (imageError) {
    errors.image = imageError;
  }

  const hasImage = Boolean(imageFile) || Boolean(hasExistingImage);
  if (trimmedName && !trimmedNote && !hasImage) {
    errors.content = 'Please add a memo note or upload an image (or both).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    trimmedName,
    trimmedNote,
  };
}
