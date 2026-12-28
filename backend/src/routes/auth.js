import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { db } from '../db.js';
import { authenticate, signToken } from '../middleware/auth.js';
import { HttpError } from '../utils/httpError.js';
import { requireString } from '../utils/validation.js';

const router = Router();

const findByEmail = db.prepare(
  `SELECT id, email, password_hash AS passwordHash, full_name AS fullName, role, is_active AS isActive
   FROM users WHERE email = ?`,
);

const toPublicUser = ({ id, email, fullName, role }) => ({ id, email, fullName, role });

router.post('/login', (req, res) => {
  const email = requireString(req.body?.email, 'Email').toLowerCase();
  const password = requireString(req.body?.password, 'Пароль');
  const user = findByEmail.get(email);

  if (!user || !user.isActive || !bcrypt.compareSync(password, user.passwordHash)) {
    throw new HttpError(401, 'Невірний email або пароль');
  }

  res.json({ token: signToken(user), user: toPublicUser(user) });
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

export default router;
