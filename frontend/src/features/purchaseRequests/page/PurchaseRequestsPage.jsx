import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Split, Stack } from '../../../shared/styled-components';
import { hasRole, PERMISSIONS } from '../../../shared/utils/roles';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useNotice } from '../../../shared/utils/useNotice';
import { useAuth } from '../../auth/utils';
import { fetchPurchaseRequests, updatePurchaseRequestStatus } from '../apiService';
import { PurchaseRequestForm } from '../components/PurchaseRequestForm';
import { PurchaseRequestsTable } from '../components/PurchaseRequestsTable';
import { REQUEST_STATUS } from '../utils';

export function PurchaseRequestsPage() {
  const { user } = useAuth();
  const requests = useAsyncData(fetchPurchaseRequests);
  const [pendingId, setPendingId] = useState(null);
  const { notice, showSuccess, showError } = useNotice();
  const canManage = hasRole(user, PERMISSIONS.managePurchaseRequests);

  const handleStatusChange = async (request, status) => {
    setPendingId(request.id);
    try {
      await updatePurchaseRequestStatus(request.id, status);
      showSuccess(`Заявка на «${request.materialName}»: ${REQUEST_STATUS[status].label}`);
      requests.reload();
    } catch (error) {
      showError(error.message);
    } finally {
      setPendingId(null);
    }
  };

  const list = (
    <Panel $delay={canManage ? 80 : 0}>
      <PanelHeader>
        <PanelTitle>Заявки</PanelTitle>
      </PanelHeader>
      <Stack $gap={12}>
        <StatusNotice
          notice={
            requests.error ? { id: requests.error, tone: 'error', text: requests.error } : notice
          }
        />
        <PurchaseRequestsTable
          rows={requests.data}
          isLoading={requests.isLoading}
          canManage={canManage}
          pendingId={pendingId}
          onStatusChange={handleStatusChange}
        />
      </Stack>
    </Panel>
  );

  return (
    <>
      <PageHeader
        eyebrow="Закупівлі"
        title="Заявки на закупівлю"
        lead="Поповнення сировини, якої бракує до мінімального залишку."
      />
      {canManage ? (
        <Split>
          <Panel>
            <PanelHeader>
              <PanelTitle>Нова заявка</PanelTitle>
            </PanelHeader>
            <PurchaseRequestForm onCreated={requests.reload} />
          </Panel>
          {list}
        </Split>
      ) : (
        list
      )}
    </>
  );
}
