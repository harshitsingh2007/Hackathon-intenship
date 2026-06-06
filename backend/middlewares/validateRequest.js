const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_PATTERN.test(email.trim());
}

export function findMissingFields(payload = {}, requiredFields = []) {
  return requiredFields.filter((field) => {
    const value = payload[field];
    if (value === undefined || value === null) return true;
    return typeof value === 'string' && value.trim().length === 0;
  });
}

export function validateReviewPayload(payload = {}) {
  const missing = findMissingFields(payload, ['comment']);
  const rating = Number(payload.rating);

  if (missing.length > 0) {
    return { valid: false, error: `Missing required field(s): ${missing.join(', ')}` };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { valid: false, error: 'Rating must be an integer between 1 and 5.' };
  }
  return { valid: true, rating, comment: payload.comment.trim() };
}
