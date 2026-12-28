import { DataTable } from '../../../shared/components/DataTable';
import { Badge, CellStack, CompactSelect, Muted, Strong } from '../../../shared/styled-components';
import { formatDate, formatQuantity } from '../../../shared/utils/format';
import { REQUEST_STATUS } from '../utils';

const STATUS_OPTIONS = Object.entries(REQUEST_STATUS);

export function PurchaseRequestsTable({ rows, isLoading, canManage, pendingId, onStatusChange }) {
  const columns = [
    {
      key: 'materialName',
      title: 'Матеріал',
      render: (row) => (
        <CellStack>
          <Strong>{row.materialName}</Strong>
          <Muted>{row.note || row.materialCode}</Muted>
        </CellStack>
      ),
    },
    {
      key: 'quantity',
      title: 'Кількість',
      align: 'right',
      mono: true,
      render: (row) => formatQuantity(row.quantity, row.unit),
    },
    {
      key: 'neededBy',
      title: 'Потрібно до',
      mono: true,
      render: (row) => formatDate(row.neededBy),
    },
    { key: 'createdBy', title: 'Автор', render: (row) => <Muted>{row.createdBy}</Muted> },
    {
      key: 'status',
      title: 'Статус',
      render: (row) =>
        canManage ? (
          <CompactSelect
            value={row.status}
            disabled={pendingId === row.id}
            onChange={(event) => onStatusChange(row, event.target.value)}
            aria-label={`Статус заявки на ${row.materialName}`}
          >
            {STATUS_OPTIONS.map(([value, status]) => (
              <option key={value} value={value}>
                {status.label}
              </option>
            ))}
          </CompactSelect>
        ) : (
          <Badge $tone={REQUEST_STATUS[row.status].tone}>{REQUEST_STATUS[row.status].label}</Badge>
        ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyText="Заявок на закупівлю поки немає"
    />
  );
}
