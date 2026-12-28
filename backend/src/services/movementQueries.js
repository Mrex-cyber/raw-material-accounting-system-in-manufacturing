import { db } from '../db.js';

export const SELECT_MOVEMENT = `
  SELECT sm.id, sm.type, sm.quantity, sm.movement_date AS movementDate, sm.note,
    sm.supply_batch AS supplyBatch, sm.supplier,
    m.id AS materialId, m.code AS materialCode, m.name AS materialName, m.unit,
    ROUND(sm.quantity * m.unit_price, 2) AS value,
    w.id AS warehouseId, w.name AS warehouseName,
    pb.id AS productionBatchId, pb.code AS productionBatchCode, pb.product,
    u.full_name AS createdBy
  FROM stock_movements sm
  JOIN materials m ON m.id = sm.material_id
  JOIN warehouses w ON w.id = sm.warehouse_id
  JOIN users u ON u.id = sm.created_by
  LEFT JOIN production_batches pb ON pb.id = sm.production_batch_id`;

const listByType = db.prepare(
  `${SELECT_MOVEMENT}
   WHERE sm.type = @type AND sm.movement_date BETWEEN @from AND @to
   ORDER BY sm.movement_date DESC, sm.id DESC`,
);

const findById = db.prepare(`${SELECT_MOVEMENT} WHERE sm.id = ?`);

export function listMovements(type, period) {
  return listByType.all({ type, ...period });
}

export function findMovement(id) {
  return findById.get(id);
}
