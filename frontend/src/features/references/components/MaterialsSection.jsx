import { DataTable } from '../../../shared/components/DataTable';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import {
  CellStack,
  Muted,
  Panel,
  PanelHeader,
  PanelTitle,
  Split,
  Stack,
  Strong,
} from '../../../shared/styled-components';
import { formatMoney, formatNumber } from '../../../shared/utils/format';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { createMaterial, deleteMaterial, fetchMaterials, updateMaterial } from '../apiService';
import { useReferenceEditor } from '../utils/useReferenceEditor';
import { MaterialForm } from './MaterialForm';
import { RowActions } from './RowActions';

export function MaterialsSection() {
  const materials = useAsyncData(fetchMaterials);
  const editor = useReferenceEditor({
    create: createMaterial,
    update: updateMaterial,
    remove: deleteMaterial,
    onChanged: materials.reload,
    describe: (material) => `Матеріал ${material.code}`,
  });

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
      key: 'minStock',
      title: 'Мінімум',
      align: 'right',
      mono: true,
      render: (row) => formatNumber(row.minStock),
    },
    {
      key: 'unitPrice',
      title: 'Ціна',
      align: 'right',
      mono: true,
      render: (row) => formatMoney(row.unitPrice),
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
          <PanelTitle>
            {editor.editing ? `Редагування ${editor.editing.code}` : 'Новий матеріал'}
          </PanelTitle>
        </PanelHeader>
        <Stack $gap={14}>
          <MaterialForm
            key={editor.formKey}
            material={editor.editing}
            isSubmitting={editor.isSubmitting}
            onSubmit={editor.submit}
            onCancel={editor.cancelEditing}
          />
          <StatusNotice notice={editor.notice} />
        </Stack>
      </Panel>
      <Panel $delay={80}>
        <PanelHeader>
          <PanelTitle>Довідник матеріалів</PanelTitle>
        </PanelHeader>
        {materials.error && (
          <StatusNotice notice={{ id: materials.error, tone: 'error', text: materials.error }} />
        )}
        <DataTable columns={columns} rows={materials.data} isLoading={materials.isLoading} />
      </Panel>
    </Split>
  );
}
