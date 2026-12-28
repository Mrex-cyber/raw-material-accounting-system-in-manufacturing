import { db } from '../db.js';

const SIGNED_QUANTITY = "CASE WHEN sm.type = 'receipt' THEN sm.quantity ELSE -sm.quantity END";

const balanceStatement = db.prepare(
  `SELECT ROUND(COALESCE(SUM(${SIGNED_QUANTITY}), 0), 3) AS balance
   FROM stock_movements sm WHERE sm.material_id = ? AND sm.warehouse_id = ?`,
);

const stockRowsStatement = db.prepare(
  `SELECT m.id AS materialId, m.code, m.name, m.unit, w.id AS warehouseId, w.name AS warehouseName,
     ROUND(SUM(${SIGNED_QUANTITY}), 3) AS balance
   FROM stock_movements sm
   JOIN materials m ON m.id = sm.material_id
   JOIN warehouses w ON w.id = sm.warehouse_id
   WHERE (@warehouseId IS NULL OR sm.warehouse_id = @warehouseId)
   GROUP BY m.id, w.id
   ORDER BY m.name, w.name`,
);

const materialTotalsStatement = db.prepare(
  `SELECT m.id AS materialId, m.code, m.name, m.unit, m.min_stock AS minStock,
     ROUND(COALESCE(SUM(${SIGNED_QUANTITY}), 0), 3) AS balance
   FROM materials m
   LEFT JOIN stock_movements sm ON sm.material_id = m.id
   GROUP BY m.id
   ORDER BY m.name`,
);

export function getBalance(materialId, warehouseId) {
  return balanceStatement.get(materialId, warehouseId).balance;
}

export function listStock(warehouseId = null) {
  const totals = materialTotalsStatement.all().map((total) => ({
    ...total,
    shortage: Math.max(0, Number((total.minStock - total.balance).toFixed(3))),
  }));

  return { rows: stockRowsStatement.all({ warehouseId }), totals };
}
