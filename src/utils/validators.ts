const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface ValidationResult {
  valid: boolean;
  message?: string;
}

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return {
      valid: false,
      message: 'Please enter an email address.',
    };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return {
      valid: false,
      message: 'Please enter a valid email address (for example, name@domain.com).',
    };
  }
  return { valid: true };
}

export function validateRequiredText(value: string, fieldLabel: string, minLength = 2): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return {
      valid: false,
      message: `${fieldLabel} is required.`,
    };
  }
  if (trimmed.length < minLength) {
    return {
      valid: false,
      message: `${fieldLabel} must be at least ${minLength} characters.`,
    };
  }
  return { valid: true };
}

