import { DataTable } from '../../../shared/components/DataTable';
import { CellStack, Muted, Strong } from '../../../shared/styled-components';
import { formatMoney, formatQuantity } from '../../../shared/utils/format';

const columns = [
  {
    key: 'batchCode',
    title: 'Партія',
    render: (row) => (
      <CellStack>
        <Strong>{row.batchCode}</Strong>
        <Muted>{row.product}</Muted>
      </CellStack>
    ),
  },
  { key: 'materialName', title: 'Матеріал' },
  {
    key: 'quantity',
    title: 'Витрачено',
    align: 'right',
    mono: true,
    render: (row) => formatQuantity(row.quantity, row.unit),
  },
  {
    key: 'value',
    title: 'Вартість',
    align: 'right',
    mono: true,
    render: (row) => formatMoney(row.value),
  },
];

export function BatchesReport({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      getRowKey={(row) => `${row.batchId}-${row.materialId}`}
      emptyText="За вибраний період списань під партії не було"
    />
  );
}
