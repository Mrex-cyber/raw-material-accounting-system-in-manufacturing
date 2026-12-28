import { HttpError } from './httpError.js';
import { daysAgo, isIsoDate } from './dates.js';

export function parsePeriod(query) {
  const from = query.from || daysAgo(30);
  const to = query.to || daysAgo(0);
  if (!isIsoDate(from) || !isIsoDate(to)) {
    throw new HttpError(400, 'Некоректний період: використовуйте формат РРРР-ММ-ДД');
  }
  if (from > to) {
    throw new HttpError(400, 'Дата початку періоду не може бути пізнішою за дату завершення');
  }
  return { from, to };
}
