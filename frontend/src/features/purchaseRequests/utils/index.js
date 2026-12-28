import { daysAgoIso, formatQuantity, parseDecimal } from '../../../shared/utils/format';

export const REQUEST_STATUS = {
  new: { label: 'Нова', tone: 'info' },
  ordered: { label: 'Замовлено', tone: 'warning' },
  received: { label: 'Отримано', tone: 'success' },
  cancelled: { label: 'Скасовано', tone: 'neutral' },
};

export const createInitialRequest = () => ({
  materialId: '',
  quantity: '',
  neededBy: daysAgoIso(-7),
  note: '',
});

export const toRequestPayload = (form) => ({
  ...form,
  materialId: Number(form.materialId),
  quantity: parseDecimal(form.quantity),
});

export function getShortageHint(totals, materialId) {
  const total = totals?.find((item) => String(item.materialId) === String(materialId));
  if (!total) {
    return undefined;
  }
  if (total.shortage > 0) {
    return {
      text: `Дефіцит ${formatQuantity(total.shortage, total.unit)} — залишок ${formatQuantity(total.balance, total.unit)} при мінімумі ${formatQuantity(total.minStock, total.unit)}`,
      tone: 'danger',
    };
  }
  return { text: `Поточний залишок: ${formatQuantity(total.balance, total.unit)}` };
}
