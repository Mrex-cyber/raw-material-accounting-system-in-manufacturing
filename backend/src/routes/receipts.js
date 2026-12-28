import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { findMovement, listMovements } from '../services/movementQueries.js';
import { parsePeriod } from '../utils/period.js';
import {
  optionalString,
  requireDate,
  requireId,
  requirePositiveNumber,
  requireRecord,
  requireString,
} from '../utils/validation.js';

const router = Router();

const materialExists = db.prepare('SELECT id FROM materials WHERE id = ?');
const warehouseExists = db.prepare('SELECT id FROM warehouses WHERE id = ?');
const insertReceipt = db.prepare(
  `INSERT INTO stock_movements (type, material_id, warehouse_id, quantity, supply_batch, supplier, movement_date, note, created_by)
   VALUES ('receipt', @materialId, @warehouseId, @quantity, @supplyBatch, @supplier, @movementDate, @note, @createdBy)`,
);

router.get(
  '/',
  authorize(ROLES.WAREHOUSE, ROLES.PURCHASING, ROLES.ACCOUNTANT, ROLES.ADMIN),
  (req, res) => {
    res.json(listMovements('receipt', parsePeriod(req.query)));
  },
);

router.post('/', authorize(ROLES.WAREHOUSE, ROLES.PURCHASING, ROLES.ADMIN), (req, res) => {
  const body = req.body ?? {};
  const receipt = {
    materialId: requireId(body.materialId, 'Матеріал'),
    warehouseId: requireId(body.warehouseId, 'Склад'),
    quantity: requirePositiveNumber(body.quantity, 'Кількість'),
    supplyBatch: requireString(body.supplyBatch, 'Партія постачання', 40),
    supplier: requireString(body.supplier, 'Постачальник', 120),
    movementDate: requireDate(body.movementDate, 'Дата надходження'),
    note: optionalString(body.note, 'Примітка'),
    createdBy: req.user.id,
  };

  requireRecord(materialExists.get(receipt.materialId), 'Матеріал не знайдено');
  requireRecord(warehouseExists.get(receipt.warehouseId), 'Склад не знайдено');

  const { lastInsertRowid } = insertReceipt.run(receipt);
  res.status(201).json(findMovement(lastInsertRowid));
});

export default router;
