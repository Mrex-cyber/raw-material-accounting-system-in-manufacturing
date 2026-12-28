import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { HttpError } from '../utils/httpError.js';
import { optionalString, requireId, requireRecord, requireString } from '../utils/validation.js';

const router = Router();

const listWarehouses = db.prepare('SELECT id, name, location FROM warehouses ORDER BY name');
const findWarehouse = db.prepare('SELECT id, name, location FROM warehouses WHERE id = ?');
const insertWarehouse = db.prepare(
  'INSERT INTO warehouses (name, location) VALUES (@name, @location)',
);
const updateWarehouse = db.prepare(
  'UPDATE warehouses SET name = @name, location = @location WHERE id = @id',
);
const deleteWarehouse = db.prepare('DELETE FROM warehouses WHERE id = ?');

function parseWarehouse(body = {}) {
  return {
    name: requireString(body.name, 'Назва складу', 80),
    location: optionalString(body.location, 'Розташування', 120),
  };
}

router.get('/', (_req, res) => {
  res.json(listWarehouses.all());
});

router.post('/', authorize(ROLES.ADMIN), (req, res) => {
  const { lastInsertRowid } = insertWarehouse.run(parseWarehouse(req.body));
  res.status(201).json(findWarehouse.get(lastInsertRowid));
});

router.put('/:id', authorize(ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Склад');
  const { changes } = updateWarehouse.run({ id, ...parseWarehouse(req.body) });
  if (changes === 0) {
    throw new HttpError(404, 'Склад не знайдено');
  }
  res.json(findWarehouse.get(id));
});

router.delete('/:id', authorize(ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Склад');
  requireRecord(findWarehouse.get(id), 'Склад не знайдено');
  deleteWarehouse.run(id);
  res.status(204).end();
});

export default router;
