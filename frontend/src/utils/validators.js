const ALLOWED_RESUME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export function validateEmailAddress(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePasswordStrength(password) {
  const value = String(password ?? '');
  if (value.length < 8) {
    return { valid: false, message: 'Password must contain at least 8 characters.' };
  }
  if (!/\d/.test(value)) {
    return { valid: false, message: 'Password must include at least one digit.' };
  }
  return { valid: true, message: '' };
}

export function validateResumeFile(file, maxSizeMb = 5) {
  if (!file) {
    return { valid: false, message: 'Please attach a resume file.' };
  }
  if (!ALLOWED_RESUME_TYPES.has(file.type)) {
    return { valid: false, message: 'Resume must be a PDF, PNG, JPG, or WEBP file.' };
  }
  if (file.size > maxSizeMb * 1024 * 1024) {
    return { valid: false, message: `Resume must be smaller than ${maxSizeMb} MB.` };
  }
  return { valid: true, message: '' };
}
