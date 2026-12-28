import { Router } from 'express';
import { listStock } from '../services/stockService.js';
import { requireId } from '../utils/validation.js';

const router = Router();

router.get('/', (req, res) => {
  const warehouseId = req.query.warehouseId ? requireId(req.query.warehouseId, 'Склад') : null;
  res.json(listStock(warehouseId));
});

export default router;
