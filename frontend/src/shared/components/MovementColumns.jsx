import { CellStack, Muted, Strong } from '../styled-components';
import { formatDate, formatQuantity } from '../utils/format';

export const movementDateColumn = {
  key: 'movementDate',
  title: 'Дата',
  mono: true,
  render: (row) => formatDate(row.movementDate),
};

export const movementMaterialColumn = {
  key: 'materialName',
  title: 'Матеріал',
  render: (row) => (
    <CellStack>
      <Strong>{row.materialName}</Strong>
      <Muted>{row.materialCode}</Muted>
    </CellStack>
  ),
};

export const movementWarehouseColumn = { key: 'warehouseName', title: 'Склад' };

export const movementQuantityColumn = {
  key: 'quantity',
  title: 'Кількість',
  align: 'right',
  mono: true,
  render: (row) => formatQuantity(row.quantity, row.unit),
};

export const movementAuthorColumn = {
  key: 'createdBy',
  title: 'Вніс',
  render: (row) => <Muted>{row.createdBy}</Muted>,
};
