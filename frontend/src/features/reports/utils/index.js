import { formatDate } from '../../../shared/utils/format';

export const REPORT_TABS = [
  { id: 'summary', label: 'Зведення' },
  { id: 'movements', label: 'Рух сировини' },
  { id: 'batches', label: 'За партіями' },
];

const MOVEMENT_TYPES = { receipt: 'Надходження', issue: 'Списання' };

export const getMovementTypeLabel = (type) => MOVEMENT_TYPES[type];

const CSV_COLUMNS = {
  summary: [
    ['Код', (row) => row.code],
    ['Матеріал', (row) => row.name],
    ['Од.', (row) => row.unit],
    ['Надійшло', (row) => row.received],
    ['Списано', (row) => row.issued],
    ['Залишок', (row) => row.balance],
    ['Мінімум', (row) => row.minStock],
    ['Дефіцит', (row) => row.shortage],
    ['Вартість списаного, грн', (row) => row.issuedValue],
    ['Вартість залишку, грн', (row) => row.balanceValue],
  ],
  movements: [
    ['Дата', (row) => formatDate(row.movementDate)],
    ['Тип', (row) => getMovementTypeLabel(row.type)],
    ['Матеріал', (row) => row.materialName],
    ['Склад', (row) => row.warehouseName],
    ['Кількість', (row) => row.quantity],
    ['Од.', (row) => row.unit],
    ['Партія / постачальник', (row) => row.productionBatchCode ?? row.supplier],
    ['Вартість, грн', (row) => row.value],
    ['Вніс', (row) => row.createdBy],
  ],
  batches: [
    ['Партія', (row) => row.batchCode],
    ['Продукція', (row) => row.product],
    ['Матеріал', (row) => row.materialName],
    ['Кількість', (row) => row.quantity],
    ['Од.', (row) => row.unit],
    ['Вартість, грн', (row) => row.value],
  ],
};

const escapeCsv = (value) => {
  const text = typeof value === 'number' ? String(value).replace('.', ',') : String(value ?? '');
  return /[";\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

export function downloadReportCsv(type, period, rows) {
  const columns = CSV_COLUMNS[type];
  const lines = [
    columns.map(([title]) => escapeCsv(title)).join(';'),
    ...rows.map((row) => columns.map(([, getValue]) => escapeCsv(getValue(row))).join(';')),
  ];
  const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `rmas-${type}-${period.from}-${period.to}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function getSummaryTotals(rows) {
  return rows.reduce(
    (totals, row) => ({
      issuedValue: totals.issuedValue + row.issuedValue,
      balanceValue: totals.balanceValue + row.balanceValue,
      shortageCount: totals.shortageCount + (row.shortage > 0 ? 1 : 0),
    }),
    { issuedValue: 0, balanceValue: 0, shortageCount: 0 },
  );
}
