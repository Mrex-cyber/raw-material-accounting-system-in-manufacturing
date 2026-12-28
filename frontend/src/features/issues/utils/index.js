import { formatQuantity, parseDecimal, todayIso } from '../../../shared/utils/format';

export const createInitialIssue = (previous) => ({
  materialId: '',
  warehouseId: previous?.warehouseId ?? '',
  productionBatchId: previous?.productionBatchId ?? '',
  quantity: '',
  movementDate: previous?.movementDate ?? todayIso(),
  note: '',
});

export const toIssuePayload = (form) => ({
  ...form,
  materialId: Number(form.materialId),
  warehouseId: Number(form.warehouseId),
  productionBatchId: Number(form.productionBatchId),
  quantity: parseDecimal(form.quantity),
});

export function getAvailable(stockRows, materialId, warehouseId) {
  if (!materialId || !warehouseId) {
    return null;
  }
  const row = stockRows?.find(
    (item) =>
      String(item.materialId) === String(materialId) &&
      String(item.warehouseId) === String(warehouseId),
  );
  return row?.balance ?? 0;
}

export function getQuantityHint(available, quantity, unit) {
  if (available === null) {
    return { text: 'Оберіть матеріал і склад, щоб побачити доступний залишок' };
  }
  const requested = parseDecimal(quantity);
  if (quantity && requested > available) {
    return {
      text: `Перевищує доступний залишок: ${formatQuantity(available, unit)}`,
      tone: 'danger',
    };
  }
  return { text: `Доступно на складі: ${formatQuantity(available, unit)}` };
}
