import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const NAME_LIMITS = { min: 2, max: 40 } as const;
export const MESSAGE_LIMITS = { min: 10, max: 300 } as const;

/** Litere (inclusiv diacritice), separate prin spații, cratimă sau apostrof. */
export const NAME_PATTERN = /^[\p{L}\p{M}]+(?:(?: +|[-'’])[\p{L}\p{M}]+)*$/u;

/**
 * Validează un câmp text ignorând spațiile de la început și sfârșit,
 * astfel încât un câmp completat doar cu spații este considerat gol.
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
