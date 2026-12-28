import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { PeriodFilter } from '../../../shared/components/PeriodFilter';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Split, Toolbar } from '../../../shared/styled-components';
import { defaultPeriod } from '../../../shared/utils/format';
import { hasRole, PERMISSIONS } from '../../../shared/utils/roles';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useAuth } from '../../auth/utils';
import { fetchReceipts } from '../apiService';
import { ReceiptForm } from '../components/ReceiptForm';
import { ReceiptsTable } from '../components/ReceiptsTable';

export function ReceiptsPage() {
  const { user } = useAuth();
  const [period, setPeriod] = useState(defaultPeriod);
  const receipts = useAsyncData(() => fetchReceipts(period), [period.from, period.to]);
  const canCreate = hasRole(user, PERMISSIONS.createReceipt);

  const journal = (
    <Panel $delay={canCreate ? 80 : 0}>
      <PanelHeader>
        <PanelTitle>Журнал надходжень</PanelTitle>
      </PanelHeader>
      <Toolbar>
        <PeriodFilter period={period} onChange={setPeriod} />
      </Toolbar>
      {receipts.error && (
        <StatusNotice notice={{ id: receipts.error, tone: 'error', text: receipts.error }} />
      )}
      <ReceiptsTable rows={receipts.data} isLoading={receipts.isLoading} />
    </Panel>
  );

  return (
    <>
      <PageHeader
        eyebrow="FR-01"
        title="Надходження сировини"
        lead="Реєстрація сировини, що надійшла на склад: кількість, партія постачання, постачальник і дата."
      />
      {canCreate ? (
        <Split>
          <Panel>
            <PanelHeader>
              <PanelTitle>Нове надходження</PanelTitle>
            </PanelHeader>
            <ReceiptForm onCreated={receipts.reload} />
          </Panel>
          {journal}
        </Split>
      ) : (
        journal
      )}
    </>
  );
}
