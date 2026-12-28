import { DataTable } from '../../../shared/components/DataTable';
import {
  movementAuthorColumn,
  movementDateColumn,
  movementMaterialColumn,
  movementQuantityColumn,
  movementWarehouseColumn,
} from '../../../shared/components/MovementColumns';
import { Badge, Muted } from '../../../shared/styled-components';
import { formatMoney } from '../../../shared/utils/format';
import { getMovementTypeLabel } from '../utils';

const columns = [
  movementDateColumn,
  {
    key: 'type',
    title: 'Тип',
    render: (row) => (
      <Badge $tone={row.type === 'receipt' ? 'info' : 'warning'}>
        {getMovementTypeLabel(row.type)}
      </Badge>
    ),
  },
  movementMaterialColumn,
  movementWarehouseColumn,
  movementQuantityColumn,
  {
    key: 'reference',
    title: 'Партія / постачальник',
    render: (row) => row.productionBatchCode ?? <Muted>{row.supplier}</Muted>,
  },
  {
    key: 'value',
    title: 'Вартість',
    align: 'right',
    mono: true,
    render: (row) => formatMoney(row.value),
  },
  movementAuthorColumn,
];

export function MovementsReport({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyText="За вибраний період руху сировини не було"
    />
  );
}
