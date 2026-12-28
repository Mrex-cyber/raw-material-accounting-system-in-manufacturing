import { DataTable } from '../../../shared/components/DataTable';
import {
  movementAuthorColumn,
  movementDateColumn,
  movementMaterialColumn,
  movementQuantityColumn,
  movementWarehouseColumn,
} from '../../../shared/components/MovementColumns';
import { CellStack, Muted } from '../../../shared/styled-components';

const columns = [
  movementDateColumn,
  movementMaterialColumn,
  movementWarehouseColumn,
  movementQuantityColumn,
  {
    key: 'supplier',
    title: 'Постачання',
    render: (row) => (
      <CellStack>
        <span>{row.supplier}</span>
        <Muted>партія {row.supplyBatch}</Muted>
      </CellStack>
    ),
  },
  movementAuthorColumn,
];

export function ReceiptsTable({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyText="За вибраний період надходжень немає"
    />
  );
}
