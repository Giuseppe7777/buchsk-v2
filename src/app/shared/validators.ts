import { AbstractControl, ValidationErrors, ValidatorFn, FormGroup } from '@angular/forms';

/** =========
 *  Regex/правила (дзеркалять бекенд)
 *  ========= */
export const E164_REGEX = /^\+\d{10,15}$/;                 // phone: +421..., 10–15 цифр
export const NAME_REGEX = /^[\p{L}\s'-]+$/u;               // літери, пробіли, апостроф, дефіс
export const OTP_REGEX  = /^\d{5,6}$/;                     // 5 або 6 цифр

/** =========
 *  Строкові перевірки (зручно для валідації «поза формами»)
 *  ========= */
export function validatePhoneStr(v: string | null | undefined): boolean {
  if (!v) return false;
  return E164_REGEX.test(v);
}

export function validateNameStr(v: string | null | undefined): boolean {
  if (!v) return false;
  if (v.length < 2 || v.length > 50) return false;
  return NAME_REGEX.test(v);
}

export function validateOtpStr(v: string | null | undefined): boolean {
  if (!v) return false;
  return OTP_REGEX.test(v);
}

export function validatePasswordStr(v: string | null | undefined): boolean {
  if (!v) return false;
  const hasMinLen = v.length >= 8;
  const hasLower  = /\p{Ll}/u.test(v);         // будь-яка мала літера (Unicode)
  const hasUpper  = /\p{Lu}/u.test(v);         // будь-яка велика літера (Unicode)
  const hasDigit  = /\p{Nd}/u.test(v);         // цифра (Unicode)
  const hasSpec   = /[^\p{L}\p{Nd}]/u.test(v); // спецсимвол (не літера і не цифра)
  return hasMinLen && hasLower && hasUpper && hasDigit && hasSpec;
}

/** =========
 *  Angular ValidatorFn (для Reactive Forms)
 *  ========= */

/** phone: E.164 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string;
    if (!v) return null; // required окремо через Validators.required
    return E164_REGEX.test(v) ? null : { e164: true };
  };
}

/** name: Length 2..50 + pattern */
export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = (control.value ?? '') as string;
    if (!v) return null; // required окремо
    if (v.length < 2) return { nameMin: { requiredMin: 2, actual: v.length } };
    if (v.length > 50) return { nameMax: { requiredMax: 50, actual: v.length } };
    if (!NAME_REGEX.test(v)) return { namePattern: true };
    return null;
  };
}

/** otp: /^\d{5,6}$/ */
export function otpValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string;
    if (!v) return null; // required окремо
    return OTP_REGEX.test(v) ? null : { otpFormat: true };
  };
}

/** password complexity */
export function passwordComplexityValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const v = control.value as string;
    if (!v) return null;

    const hasMinLen = v.length >= 8;
    const hasLower  = /\p{Ll}/u.test(v);
    const hasUpper  = /\p{Lu}/u.test(v);
    const hasDigit  = /\p{Nd}/u.test(v);
    const hasSpec   = /[^\p{L}\p{Nd}]/u.test(v);

    const errors: ValidationErrors = {};
    if (!hasMinLen) errors['passMin']   = { requiredMin: 8, actual: v.length };
    if (!hasLower)  errors['passLower'] = true;
    if (!hasUpper)  errors['passUpper'] = true;
    if (!hasDigit)  errors['passDigit'] = true;
    if (!hasSpec)   errors['passSpec']  = true;

    return Object.keys(errors).length ? errors : null;
  };
}

/** match two fields in a FormGroup (e.g. password & confirmPassword) */
export function matchFields(field: string, confirmField: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    if (!(group instanceof FormGroup)) return null;
    const a = group.get(field);
    const b = group.get(confirmField);
    if (!a || !b) return null;

    const same = a.value === b.value;
    if (!same) {
      b.setErrors({ ...(b.errors || {}), mismatch: true });
    } else {
      // знімаємо mismatch, не чіпаючи інші помилки
      if (b.errors) {
        const { mismatch, ...rest } = b.errors;
        b.setErrors(Object.keys(rest).length ? rest : null);
      }
    }
    return null;
  };
}

/** =========
 *  Зручна мапа повідомлень (опційно для шаблонів)
 *  ========= */
export const VALIDATION_MESSAGES: Record<string, string> = {
  required: 'This field is required.',
  e164: 'Phone must be in E.164 format, e.g. +421xxxxxxxxx.',
  nameMin: 'Must be at least 2 characters.',
  nameMax: 'Must be at most 150 characters.',
  namePattern: "Only letters, spaces, apostrophes and hyphens are allowed.",
  otpFormat: 'OTP must be 5 or 6 digits.',
  passMin: 'At least 8 characters.',
  passLower: 'Needs a lowercase letter.',
  passUpper: 'Needs an uppercase letter.',
  passDigit: 'Needs a digit.',
  passSpec: 'Needs a special character.',
  mismatch: 'Values do not match.',
};
