import { DataTable } from '../../../shared/components/DataTable';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import {
  Muted,
  Panel,
  PanelHeader,
  PanelTitle,
  Split,
  Stack,
  Strong,
} from '../../../shared/styled-components';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { createWarehouse, deleteWarehouse, fetchWarehouses, updateWarehouse } from '../apiService';
import { useReferenceEditor } from '../utils/useReferenceEditor';
import { RowActions } from './RowActions';
import { WarehouseForm } from './WarehouseForm';

export function WarehousesSection() {
  const warehouses = useAsyncData(fetchWarehouses);
  const editor = useReferenceEditor({
    create: createWarehouse,
    update: updateWarehouse,
    remove: deleteWarehouse,
    onChanged: warehouses.reload,
    describe: (warehouse) => `Склад «${warehouse.name}»`,
  });

  const columns = [
    { key: 'name', title: 'Склад', render: (row) => <Strong>{row.name}</Strong> },
    {
      key: 'location',
      title: 'Розташування',
      render: (row) => <Muted>{row.location || '—'}</Muted>,
    },
    {
      key: 'actions',
      title: '',
      align: 'right',
      render: (row) => (
        <RowActions
          isEditing={editor.editing?.id === row.id}
          isPending={editor.pendingId === row.id}
          onEdit={() => editor.startEditing(row)}
          onDelete={() => editor.removeItem(row)}
        />
      ),
    },
  ];

  return (
    <Split>
      <Panel ref={editor.formRef}>
        <PanelHeader>
          <PanelTitle>{editor.editing ? 'Редагування складу' : 'Новий склад'}</PanelTitle>
        </PanelHeader>
        <Stack $gap={14}>
          <WarehouseForm
            key={editor.formKey}
            warehouse={editor.editing}
            isSubmitting={editor.isSubmitting}
            onSubmit={editor.submit}
            onCancel={editor.cancelEditing}
          />
          <StatusNotice notice={editor.notice} />
        </Stack>
      </Panel>
      <Panel $delay={80}>
        <PanelHeader>
          <PanelTitle>Склади підприємства</PanelTitle>
        </PanelHeader>
        {warehouses.error && (
          <StatusNotice notice={{ id: warehouses.error, tone: 'error', text: warehouses.error }} />
        )}
        <DataTable columns={columns} rows={warehouses.data} isLoading={warehouses.isLoading} />
      </Panel>
    </Split>
  );
}
