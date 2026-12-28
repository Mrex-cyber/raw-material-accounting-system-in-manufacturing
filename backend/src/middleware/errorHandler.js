import { HttpError } from '../utils/httpError.js';

const SQLITE_MESSAGES = {
  SQLITE_CONSTRAINT_UNIQUE: [409, 'Запис з такими даними вже існує'],
  SQLITE_CONSTRAINT_FOREIGNKEY: [
    409,
    'Запис використовується в інших даних і не може бути змінений',
  ],
  SQLITE_CONSTRAINT_CHECK: [400, 'Дані не відповідають правилам обліку'],
};

export function notFound() {
  throw new HttpError(404, 'Маршрут не знайдено');
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof HttpError) {
    return res.status(error.status).json({ error: error.message });
  }

  if (SQLITE_MESSAGES[error?.code]) {
    const [status, message] = SQLITE_MESSAGES[error.code];
    return res.status(status).json({ error: message });
  }

  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некоректний формат запиту' });
  }

  console.error(error);
  return res.status(500).json({ error: 'Внутрішня помилка сервера' });
}
