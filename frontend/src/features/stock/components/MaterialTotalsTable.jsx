import { DataTable } from '../../../shared/components/DataTable';
import { Badge, CellStack, Muted, Strong } from '../../../shared/styled-components';
import { formatNumber } from '../../../shared/utils/format';
import { getStockStatus } from '../utils';

const columns = [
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
  { key: 'unit', title: 'Од.' },
  {
    key: 'balance',
    title: 'Залишок',
    align: 'right',
    mono: true,
    render: (row) => formatNumber(row.balance),
  },
  {
    key: 'minStock',
    title: 'Мінімум',
    align: 'right',
    mono: true,
    render: (row) => formatNumber(row.minStock),
  },
  {
    key: 'status',
    title: 'Стан',
    align: 'right',
    render: (row) => {
      const status = getStockStatus(row);
      return <Badge $tone={status.tone}>{status.label}</Badge>;
    },
  },
];

export function MaterialTotalsTable({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      getRowKey={(row) => row.materialId}
      getRowTone={(row) => (row.shortage > 0 ? 'danger' : undefined)}
      emptyText="Матеріалів за запитом не знайдено"
    />
  );
}
