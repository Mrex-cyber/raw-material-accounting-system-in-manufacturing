import { DataTable } from '../../../shared/components/DataTable';
import {
  movementAuthorColumn,
  movementDateColumn,
  movementMaterialColumn,
  movementQuantityColumn,
  movementWarehouseColumn,
} from '../../../shared/components/MovementColumns';
import { CellStack, Muted, Strong } from '../../../shared/styled-components';

const columns = [
  movementDateColumn,
  {
    key: 'productionBatchCode',
    title: 'Партія',
    render: (row) => (
      <CellStack>
        <Strong>{row.productionBatchCode}</Strong>
        <Muted>{row.product}</Muted>
      </CellStack>
    ),
  },
  movementMaterialColumn,
  movementWarehouseColumn,
  movementQuantityColumn,
  movementAuthorColumn,
];

export function IssuesTable({ rows, isLoading }) {
  return (
    <DataTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyText="За вибраний період списань немає"
    />
  );
}
