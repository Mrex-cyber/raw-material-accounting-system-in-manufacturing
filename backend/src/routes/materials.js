import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { HttpError } from '../utils/httpError.js';
import { requireId, requireNumber, requireRecord, requireString } from '../utils/validation.js';

const router = Router();

const SELECT_MATERIAL =
  'SELECT id, code, name, unit, min_stock AS minStock, unit_price AS unitPrice FROM materials';

const listMaterials = db.prepare(`${SELECT_MATERIAL} ORDER BY name`);
const findMaterial = db.prepare(`${SELECT_MATERIAL} WHERE id = ?`);
const insertMaterial = db.prepare(
  `INSERT INTO materials (code, name, unit, min_stock, unit_price)
   VALUES (@code, @name, @unit, @minStock, @unitPrice)`,
);
const updateMaterial = db.prepare(
  `UPDATE materials SET code = @code, name = @name, unit = @unit, min_stock = @minStock, unit_price = @unitPrice
   WHERE id = @id`,
);
const deleteMaterial = db.prepare('DELETE FROM materials WHERE id = ?');

function parseMaterial(body = {}) {
  return {
    code: requireString(body.code, 'Код', 30).toUpperCase(),
    name: requireString(body.name, 'Назва', 120),
    unit: requireString(body.unit, 'Одиниця виміру', 12),
    minStock: requireNumber(body.minStock ?? 0, 'Мінімальний залишок'),
    unitPrice: requireNumber(body.unitPrice ?? 0, 'Ціна за одиницю'),
  };
}

router.get('/', (_req, res) => {
  res.json(listMaterials.all());
});

router.post('/', authorize(ROLES.ADMIN), (req, res) => {
  const { lastInsertRowid } = insertMaterial.run(parseMaterial(req.body));
  res.status(201).json(findMaterial.get(lastInsertRowid));
});

router.put('/:id', authorize(ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Матеріал');
  const { changes } = updateMaterial.run({ id, ...parseMaterial(req.body) });
  if (changes === 0) {
    throw new HttpError(404, 'Матеріал не знайдено');
  }
  res.json(findMaterial.get(id));
});

router.delete('/:id', authorize(ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Матеріал');
  requireRecord(findMaterial.get(id), 'Матеріал не знайдено');
  deleteMaterial.run(id);
  res.status(204).end();
});

export default router;
