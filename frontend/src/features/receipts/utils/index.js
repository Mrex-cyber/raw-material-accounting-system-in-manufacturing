import { parseDecimal, todayIso } from '../../../shared/utils/format';

export const createInitialReceipt = (previous) => ({
  materialId: '',
  warehouseId: previous?.warehouseId ?? '',
  quantity: '',
  supplyBatch: '',
  supplier: '',
  movementDate: previous?.movementDate ?? todayIso(),
  note: '',
});

export const toReceiptPayload = (form) => ({
  ...form,
  materialId: Number(form.materialId),
  warehouseId: Number(form.warehouseId),
  quantity: parseDecimal(form.quantity),
});
