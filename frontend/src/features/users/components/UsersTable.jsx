import { DataTable } from '../../../shared/components/DataTable';
import {
  Badge,
  Button,
  CellStack,
  CompactSelect,
  Muted,
  Strong,
} from '../../../shared/styled-components';
import { ROLE_OPTIONS } from '../utils';

export function UsersTable({ rows, isLoading, currentUserId, pendingId, onUpdate }) {
  const isLocked = (row) => row.id === currentUserId || pendingId === row.id;

  const columns = [
    {
      key: 'fullName',
      title: 'Користувач',
      render: (row) => (
        <CellStack>
          <Strong>{row.fullName}</Strong>
          <Muted>{row.email}</Muted>
        </CellStack>
      ),
    },
    {
      key: 'role',
      title: 'Роль',
      render: (row) => (
        <CompactSelect
          value={row.role}
          disabled={isLocked(row)}
          onChange={(event) => onUpdate(row, { role: event.target.value })}
          aria-label={`Роль користувача ${row.fullName}`}
        >
          {ROLE_OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </CompactSelect>
      ),
    },
    {
      key: 'isActive',
      title: 'Статус',
      render: (row) => (
        <Badge $tone={row.isActive ? 'success' : 'neutral'}>
          {row.isActive ? 'Активний' : 'Вимкнений'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      title: '',
      align: 'right',
      render: (row) =>
        row.id === currentUserId ? (
          <Muted>Це ви</Muted>
        ) : (
          <Button
            type="button"
            $size="sm"
            $variant={row.isActive ? 'danger' : 'ghost'}
            disabled={isLocked(row)}
            onClick={() => onUpdate(row, { isActive: !row.isActive })}
          >
            {row.isActive ? 'Вимкнути' : 'Увімкнути'}
          </Button>
        ),
    },
  ];

  return <DataTable columns={columns} rows={rows} isLoading={isLoading} />;
}
