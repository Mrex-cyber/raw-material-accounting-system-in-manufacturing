import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { HttpError } from '../utils/httpError.js';
import { requireDate, requireId, requireOneOf, requireString } from '../utils/validation.js';

const router = Router();

const SELECT_BATCH = `
  SELECT pb.id, pb.code, pb.product, pb.planned_date AS plannedDate, pb.status,
    COUNT(sm.id) AS issueCount
  FROM production_batches pb
  LEFT JOIN stock_movements sm ON sm.production_batch_id = pb.id`;

const listBatches = db.prepare(
  `${SELECT_BATCH} GROUP BY pb.id ORDER BY pb.status = 'closed', pb.planned_date DESC`,
);
const findBatch = db.prepare(`${SELECT_BATCH} WHERE pb.id = ? GROUP BY pb.id`);
const insertBatch = db.prepare(
  'INSERT INTO production_batches (code, product, planned_date) VALUES (@code, @product, @plannedDate)',
);
const updateStatus = db.prepare('UPDATE production_batches SET status = ? WHERE id = ?');

router.get('/', (_req, res) => {
  res.json(listBatches.all());
});

router.post('/', authorize(ROLES.TECHNOLOGIST, ROLES.ADMIN), (req, res) => {
  const batch = {
    code: requireString(req.body?.code, 'Код партії', 30).toUpperCase(),
    product: requireString(req.body?.product, 'Продукція', 120),
    plannedDate: requireDate(req.body?.plannedDate, 'Планова дата'),
  };
  const { lastInsertRowid } = insertBatch.run(batch);
  res.status(201).json(findBatch.get(lastInsertRowid));
});

router.patch('/:id/status', authorize(ROLES.TECHNOLOGIST, ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Партія');
  const status = requireOneOf(req.body?.status, ['open', 'closed'], 'Статус');
  const { changes } = updateStatus.run(status, id);
  if (changes === 0) {
    throw new HttpError(404, 'Партію не знайдено');
  }
  res.json(findBatch.get(id));
});

export default router;
