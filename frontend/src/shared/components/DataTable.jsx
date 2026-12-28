import { EmptyCell, SkeletonLine, Table, TableScroll, Td, Th, Tr } from '../styled-components';

const SKELETON_WIDTHS = [100, 92, 96, 84, 90];

export function DataTable({
  columns,
  rows,
  isLoading,
  emptyText = 'Записів поки немає',
  getRowKey = (row) => row.id,
  getRowTone,
}) {
  if (isLoading && !rows) {
    return (
      <div aria-busy="true">
        {SKELETON_WIDTHS.map((width) => (
          <SkeletonLine key={width} $width={width} />
        ))}
      </div>
    );
  }

  const items = rows ?? [];

  return (
    <TableScroll $isBusy={isLoading}>
      <Table>
        <thead>
          <tr>
            {columns.map((column) => (
              <Th key={column.key} $align={column.align}>
                {column.title}
              </Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <EmptyCell colSpan={columns.length}>{emptyText}</EmptyCell>
            </tr>
          ) : (
            items.map((row, index) => (
              <Tr key={getRowKey(row)} $index={index} $tone={getRowTone?.(row)}>
                {columns.map((column) => (
                  <Td key={column.key} $align={column.align} $mono={column.mono}>
                    {column.render ? column.render(row) : row[column.key]}
                  </Td>
                ))}
              </Tr>
            ))
          )}
        </tbody>
      </Table>
    </TableScroll>
  );
}
