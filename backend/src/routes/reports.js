import { Router } from 'express';
import { db } from '../db.js';
import { authorize } from '../middleware/auth.js';
import { ROLES } from '../roles.js';
import { SELECT_MOVEMENT } from '../services/movementQueries.js';
import { parsePeriod } from '../utils/period.js';

const router = Router();

const summaryStatement = db.prepare(
  `SELECT m.id, m.code, m.name, m.unit, m.min_stock AS minStock, m.unit_price AS unitPrice,
     ROUND(COALESCE(SUM(CASE WHEN sm.type = 'receipt' AND sm.movement_date BETWEEN @from AND @to THEN sm.quantity END), 0), 3) AS received,
     ROUND(COALESCE(SUM(CASE WHEN sm.type = 'issue' AND sm.movement_date BETWEEN @from AND @to THEN sm.quantity END), 0), 3) AS issued,
     ROUND(COALESCE(SUM(CASE WHEN sm.type = 'receipt' THEN sm.quantity WHEN sm.type = 'issue' THEN -sm.quantity END), 0), 3) AS balance
   FROM materials m
   LEFT JOIN stock_movements sm ON sm.material_id = m.id
   GROUP BY m.id
   ORDER BY m.name`,
);

const movementsStatement = db.prepare(
  `${SELECT_MOVEMENT}
   WHERE sm.movement_date BETWEEN @from AND @to
   ORDER BY sm.movement_date DESC, sm.id DESC`,
);

const batchConsumptionStatement = db.prepare(
  `SELECT pb.id AS batchId, pb.code AS batchCode, pb.product, pb.status,
     m.id AS materialId, m.name AS materialName, m.unit,
     ROUND(SUM(sm.quantity), 3) AS quantity,
     ROUND(SUM(sm.quantity * m.unit_price), 2) AS value
   FROM stock_movements sm
   JOIN production_batches pb ON pb.id = sm.production_batch_id
   JOIN materials m ON m.id = sm.material_id
   WHERE sm.type = 'issue' AND sm.movement_date BETWEEN @from AND @to
   GROUP BY pb.id, m.id
   ORDER BY pb.code, m.name`,
);

const round = (value, digits) => Number(value.toFixed(digits));

router.use(authorize(ROLES.ACCOUNTANT, ROLES.ANALYST, ROLES.ADMIN));

router.get('/summary', (req, res) => {
  const period = parsePeriod(req.query);
  const rows = summaryStatement.all(period).map((row) => ({
    ...row,
    shortage: Math.max(0, round(row.minStock - row.balance, 3)),
    issuedValue: round(row.issued * row.unitPrice, 2),
    balanceValue: round(row.balance * row.unitPrice, 2),
  }));
  res.json({ period, rows });
});

router.get('/movements', (req, res) => {
  const period = parsePeriod(req.query);
  res.json({ period, rows: movementsStatement.all(period) });
});

router.get('/batches', (req, res) => {
  const period = parsePeriod(req.query);
  res.json({ period, rows: batchConsumptionStatement.all(period) });
});

export default router;
