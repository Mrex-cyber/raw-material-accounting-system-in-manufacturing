import { DataTable } from '../../../shared/components/DataTable';
import { Badge, Button, Strong } from '../../../shared/styled-components';
import { formatDate, formatNumber } from '../../../shared/utils/format';
import { BATCH_STATUS } from '../utils';

const baseColumns = [
  { key: 'code', title: 'Код', render: (row) => <Strong>{row.code}</Strong> },
  { key: 'product', title: 'Продукція' },
  {
    key: 'plannedDate',
    title: 'Планова дата',
    mono: true,
    render: (row) => formatDate(row.plannedDate),
  },
  {
    key: 'issueCount',
    title: 'Списань',
    align: 'right',
    mono: true,
    render: (row) => formatNumber(row.issueCount),
  },
  {
    key: 'status',
    title: 'Статус',
    render: (row) => (
      <Badge $tone={BATCH_STATUS[row.status].tone}>{BATCH_STATUS[row.status].label}</Badge>
    ),
  },
];

export function BatchesTable({ rows, isLoading, canManage, pendingId, onToggle }) {
  const columns = canManage
    ? [
        ...baseColumns,
        {
          key: 'actions',
          title: '',
          align: 'right',
          render: (row) => (
            <Button
              type="button"
              $size="sm"
              $variant="ghost"
              disabled={pendingId === row.id}
              onClick={() => onToggle(row)}
            >
              {BATCH_STATUS[row.status].action}
            </Button>
          ),
        },
      ]
    : baseColumns;

  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyText="Виробничих партій ще немає"
    />
  );
}
