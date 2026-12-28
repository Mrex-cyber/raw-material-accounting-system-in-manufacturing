import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { HttpError } from '../utils/httpError.js';
import {
  optionalString,
  requireDate,
  requireId,
  requireOneOf,
  requirePositiveNumber,
  requireRecord,
} from '../utils/validation.js';

const router = Router();

const STATUSES = ['new', 'ordered', 'received', 'cancelled'];

const SELECT_REQUEST = `
  SELECT pr.id, pr.quantity, pr.needed_by AS neededBy, pr.status, pr.note, pr.created_at AS createdAt,
    m.id AS materialId, m.code AS materialCode, m.name AS materialName, m.unit,
    u.full_name AS createdBy
  FROM purchase_requests pr
  JOIN materials m ON m.id = pr.material_id
  JOIN users u ON u.id = pr.created_by`;

const listRequests = db.prepare(
  `${SELECT_REQUEST} ORDER BY pr.status IN ('received', 'cancelled'), pr.needed_by`,
);
const findRequest = db.prepare(`${SELECT_REQUEST} WHERE pr.id = ?`);
const materialExists = db.prepare('SELECT id FROM materials WHERE id = ?');
const insertRequest = db.prepare(
  `INSERT INTO purchase_requests (material_id, quantity, needed_by, note, created_by)
   VALUES (@materialId, @quantity, @neededBy, @note, @createdBy)`,
);
const updateStatus = db.prepare('UPDATE purchase_requests SET status = ? WHERE id = ?');

router.get('/', authorize(ROLES.PURCHASING, ROLES.ANALYST, ROLES.ADMIN), (_req, res) => {
  res.json(listRequests.all());
});

router.post('/', authorize(ROLES.PURCHASING, ROLES.ADMIN), (req, res) => {
  const body = req.body ?? {};
  const request = {
    materialId: requireId(body.materialId, 'Матеріал'),
    quantity: requirePositiveNumber(body.quantity, 'Кількість'),
    neededBy: requireDate(body.neededBy, 'Потрібно до'),
    note: optionalString(body.note, 'Примітка'),
    createdBy: req.user.id,
  };
  requireRecord(materialExists.get(request.materialId), 'Матеріал не знайдено');
  const { lastInsertRowid } = insertRequest.run(request);
  res.status(201).json(findRequest.get(lastInsertRowid));
});

router.patch('/:id/status', authorize(ROLES.PURCHASING, ROLES.ADMIN), (req, res) => {
  const id = requireId(req.params.id, 'Заявка');
  const status = requireOneOf(req.body?.status, STATUSES, 'Статус');
  const { changes } = updateStatus.run(status, id);
  if (changes === 0) {
    throw new HttpError(404, 'Заявку не знайдено');
  }
  res.json(findRequest.get(id));
});

export default router;
