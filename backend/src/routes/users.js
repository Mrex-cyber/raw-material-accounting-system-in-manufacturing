import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ALL_ROLES, ROLES } from '../roles.js';
import { HttpError } from '../utils/httpError.js';
import { requireId, requireOneOf, requireRecord, requireString } from '../utils/validation.js';

const router = Router();

const SELECT_USER =
  'SELECT id, email, full_name AS fullName, role, is_active AS isActive, created_at AS createdAt FROM users';

const listUsers = db.prepare(`${SELECT_USER} ORDER BY full_name`);
const findUser = db.prepare(`${SELECT_USER} WHERE id = ?`);
const insertUser = db.prepare(
  `INSERT INTO users (email, password_hash, full_name, role)
   VALUES (@email, @passwordHash, @fullName, @role)`,
);
const updateUser = db.prepare(
  'UPDATE users SET full_name = @fullName, role = @role, is_active = @isActive WHERE id = @id',
);
const updatePassword = db.prepare('UPDATE users SET password_hash = ? WHERE id = ?');

const toUser = (user) => ({ ...user, isActive: Boolean(user.isActive) });

function requirePassword(value) {
  const password = requireString(value, 'Пароль', 72);
  if (password.length < 8) {
    throw new HttpError(400, 'Пароль має містити щонайменше 8 символів');
  }
  return password;
}

router.use(authorize(ROLES.ADMIN));

router.get('/', (_req, res) => {
  res.json(listUsers.all().map(toUser));
});

router.post('/', (req, res) => {
  const body = req.body ?? {};
  const email = requireString(body.email, 'Email', 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'Некоректний email');
  }
  const { lastInsertRowid } = insertUser.run({
    email,
    fullName: requireString(body.fullName, 'ПІБ', 120),
    role: requireOneOf(body.role, ALL_ROLES, 'Роль'),
    passwordHash: bcrypt.hashSync(requirePassword(body.password), 10),
  });
  res.status(201).json(toUser(findUser.get(lastInsertRowid)));
});

router.patch('/:id', (req, res) => {
  const id = requireId(req.params.id, 'Користувач');
  const current = requireRecord(findUser.get(id), 'Користувача не знайдено');
  const body = req.body ?? {};
  const next = {
    id,
    fullName: body.fullName === undefined ? current.fullName : requireString(body.fullName, 'ПІБ'),
    role: body.role === undefined ? current.role : requireOneOf(body.role, ALL_ROLES, 'Роль'),
    isActive: body.isActive === undefined ? current.isActive : Number(Boolean(body.isActive)),
  };

  if (id === req.user.id && (next.role !== ROLES.ADMIN || !next.isActive)) {
    throw new HttpError(400, 'Не можна зняти роль адміністратора або деактивувати власний акаунт');
  }

  db.transaction(() => {
    updateUser.run(next);
    if (body.password) {
      updatePassword.run(bcrypt.hashSync(requirePassword(body.password), 10), id);
    }
  })();

  res.json(toUser(findUser.get(id)));
});

export default router;
