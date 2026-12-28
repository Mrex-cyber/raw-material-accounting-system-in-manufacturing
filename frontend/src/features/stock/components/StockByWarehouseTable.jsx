import { DataTable } from '../../../shared/components/DataTable';
import { CellStack, Muted, Strong } from '../../../shared/styled-components';
import { formatQuantity } from '../../../shared/utils/format';

const columns = [
  { key: 'warehouseName', title: 'Склад' },
  {
    key: 'name',
    title: 'Матеріал',
    render: (row) => (
      <CellStack>
        <Strong>{row.name}</Strong>
        <Muted>{row.code}</Muted>
      </CellStack>
    ),
  },
  {
    key: 'balance',
    title: 'Залишок',
    align: 'right',
    mono: true,
    render: (row) => formatQuantity(row.balance, row.unit),
  },
];

export function StockByWarehouseTable({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      getRowKey={(row) => `${row.warehouseId}-${row.materialId}`}
      emptyText="На вибраному складі немає руху сировини"
    />
  );
}
