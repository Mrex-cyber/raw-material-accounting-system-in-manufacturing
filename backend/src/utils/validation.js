import { HttpError } from './httpError.js';
import { isIsoDate } from './dates.js';

export function requireString(value, label, maxLength = 200) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new HttpError(400, `Поле «${label}» є обов’язковим`);
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw new HttpError(400, `Поле «${label}» задовге (максимум ${maxLength} символів)`);
  }
  return trimmed;
}

export function optionalString(value, label, maxLength = 500) {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  return requireString(value, label, maxLength);
}

export function requireNumber(value, label, { min = 0, exclusiveMin = false } = {}) {
  const number = typeof value === 'string' ? Number(value.replace(',', '.')) : value;
  if (typeof number !== 'number' || !Number.isFinite(number)) {
    throw new HttpError(400, `Поле «${label}» має бути числом`);
  }
  if (exclusiveMin ? number <= min : number < min) {
    throw new HttpError(
      400,
      `Поле «${label}» має бути ${exclusiveMin ? 'більше' : 'не менше'} ${min}`,
    );
  }
  return number;
}

export function requirePositiveNumber(value, label) {
  return requireNumber(value, label, { min: 0, exclusiveMin: true });
}

export function requireId(value, label) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, `Оберіть значення для поля «${label}»`);
  }
  return id;
}

export function requireDate(value, label) {
  if (!isIsoDate(value)) {
    throw new HttpError(400, `Поле «${label}» має містити коректну дату`);
  }
  return value;
}

export function requireOneOf(value, allowed, label) {
  if (!allowed.includes(value)) {
    throw new HttpError(400, `Недопустиме значення поля «${label}»`);
  }
  return value;
}

export function requireRecord(record, message) {
  if (!record) {
    throw new HttpError(404, message);
  }
  return record;
}
