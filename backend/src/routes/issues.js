import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { findMovement, listMovements } from '../services/movementQueries.js';
import { getBalance } from '../services/stockService.js';
import { HttpError } from '../utils/httpError.js';
import { parsePeriod } from '../utils/period.js';
import {
  optionalString,
  requireDate,
  requireId,
  requirePositiveNumber,
  requireRecord,
} from '../utils/validation.js';

const router = Router();

const findMaterial = db.prepare('SELECT id, name, unit FROM materials WHERE id = ?');
const warehouseExists = db.prepare('SELECT id FROM warehouses WHERE id = ?');
const findBatch = db.prepare('SELECT id, code, status FROM production_batches WHERE id = ?');
const insertIssue = db.prepare(
  `INSERT INTO stock_movements (type, material_id, warehouse_id, quantity, production_batch_id, movement_date, note, created_by)
   VALUES ('issue', @materialId, @warehouseId, @quantity, @productionBatchId, @movementDate, @note, @createdBy)`,
);

const registerIssue = db.transaction((issue) => {
  const material = requireRecord(findMaterial.get(issue.materialId), 'Матеріал не знайдено');
  requireRecord(warehouseExists.get(issue.warehouseId), 'Склад не знайдено');
  const batch = requireRecord(findBatch.get(issue.productionBatchId), 'Партію не знайдено');

  if (batch.status !== 'open') {
    throw new HttpError(400, `Партія ${batch.code} закрита — списання неможливе`);
  }

  const balance = getBalance(issue.materialId, issue.warehouseId);
  if (balance < issue.quantity) {
    throw new HttpError(
      400,
      `Недостатньо «${material.name}» на складі: доступно ${balance} ${material.unit}`,
    );
  }

  return insertIssue.run(issue).lastInsertRowid;
});

router.get(
  '/',
  authorize(ROLES.WAREHOUSE, ROLES.TECHNOLOGIST, ROLES.ACCOUNTANT, ROLES.ADMIN),
  (req, res) => {
    res.json(listMovements('issue', parsePeriod(req.query)));
  },
);

router.post('/', authorize(ROLES.WAREHOUSE, ROLES.TECHNOLOGIST, ROLES.ADMIN), (req, res) => {
  const body = req.body ?? {};
  const id = registerIssue.immediate({
    materialId: requireId(body.materialId, 'Матеріал'),
    warehouseId: requireId(body.warehouseId, 'Склад'),
    quantity: requirePositiveNumber(body.quantity, 'Кількість'),
    productionBatchId: requireId(body.productionBatchId, 'Виробнича партія'),
    movementDate: requireDate(body.movementDate, 'Дата списання'),
    note: optionalString(body.note, 'Примітка'),
    createdBy: req.user.id,
  });

  res.status(201).json(findMovement(id));
});

export default router;
