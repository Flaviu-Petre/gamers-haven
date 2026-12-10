import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const NAME_LIMITS = { min: 2, max: 40 } as const;
export const MESSAGE_LIMITS = { min: 10, max: 300 } as const;

/** Letters (including diacritics), separated by spaces, hyphens or apostrophes. */
export const NAME_PATTERN = /^[\p{L}\p{M}]+(?:(?: +|[-'’])[\p{L}\p{M}]+)*$/u;

/**
 * Validates a text field while ignoring leading and trailing whitespace,
 * so a field filled with only spaces is treated as empty.
 */
export function trimmedText(limits: { min: number; max: number }, pattern?: RegExp): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    const value = control.value.trim();

    if (!value) {
      return { required: true };
    }
    if (pattern && !pattern.test(value)) {
      return { pattern: true };
    }
    if (value.length < limits.min) {
      return { minlength: true };
    }
    if (value.length > limits.max) {
      return { maxlength: true };
    }
    return null;
  };
}
