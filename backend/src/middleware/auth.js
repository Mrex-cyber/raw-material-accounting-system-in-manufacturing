import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { db } from '../db.js';
import { HttpError } from '../utils/httpError.js';

const findUser = db.prepare(
  'SELECT id, email, full_name AS fullName, role, is_active AS isActive FROM users WHERE id = ?',
);

export function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

export function authenticate(req, _res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Потрібна автентифікація');
  }

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret);
  } catch {
    throw new HttpError(401, 'Сесія завершилась, увійдіть знову');
  }

  const user = findUser.get(payload.sub);
  if (!user || !user.isActive) {
    throw new HttpError(401, 'Обліковий запис недоступний');
  }

  req.user = user;
  next();
}

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new HttpError(403, 'Недостатньо прав для цієї дії');
    }
    next();
  };
}
