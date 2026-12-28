import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Split, Stack } from '../../../shared/styled-components';
import { hasRole, PERMISSIONS } from '../../../shared/utils/roles';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import { useAuth } from '../../auth/utils';
import { fetchBatches, updateBatchStatus } from '../apiService';
import { BatchesTable } from '../components/BatchesTable';
import { BatchForm } from '../components/BatchForm';
import { BATCH_STATUS } from '../utils';

export function BatchesPage() {
  const { user } = useAuth();
  const batches = useAsyncData(fetchBatches);
  const [pendingId, setPendingId] = useState(null);
  const { notice, showSuccess, showError } = useNotice();
  const canManage = hasRole(user, PERMISSIONS.manageBatches);

  const handleToggle = async (batch) => {
    setPendingId(batch.id);
    try {
      const updated = await updateBatchStatus(batch.id, BATCH_STATUS[batch.status].next);
      showSuccess(`Партія ${updated.code}: ${BATCH_STATUS[updated.status].label.toLowerCase()}`);
      batches.reload();
    } catch (error) {
      showError(error.message);
    } finally {
      setPendingId(null);
    }
  };

  const list = (
    <Panel $delay={canManage ? 80 : 0}>
      <PanelHeader>
        <PanelTitle>Партії</PanelTitle>
      </PanelHeader>
      <Stack $gap={12}>
        <StatusNotice
          notice={
            batches.error ? { id: batches.error, tone: 'error', text: batches.error } : notice
          }
        />
        <BatchesTable
          rows={batches.data}
          isLoading={batches.isLoading}
          canManage={canManage}
          pendingId={pendingId}
          onToggle={handleToggle}
        />
      </Stack>
    </Panel>
  );

  return (
    <>
      <PageHeader
        eyebrow="FR-02"
        title="Виробничі партії"
        lead="Партії, під які списується сировина. Закриті партії не приймають нових списань."
      />
      {canManage ? (
        <Split>
          <Panel>
            <PanelHeader>
              <PanelTitle>Нова партія</PanelTitle>
            </PanelHeader>
            <BatchForm onCreated={batches.reload} />
          </Panel>
          {list}
        </Split>
      ) : (
        list
      )}
    </>
  );
}
