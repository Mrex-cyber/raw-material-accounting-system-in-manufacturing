import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { PeriodFilter } from '../../../shared/components/PeriodFilter';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Split, Toolbar } from '../../../shared/styled-components';
import { defaultPeriod } from '../../../shared/utils/format';
import { hasRole, PERMISSIONS } from '../../../shared/utils/roles';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { useAuth } from '../../auth/utils';
import { fetchIssues } from '../apiService';
import { IssueForm } from '../components/IssueForm';
import { IssuesTable } from '../components/IssuesTable';

export function IssuesPage() {
  const { user } = useAuth();
  const [period, setPeriod] = useState(defaultPeriod);
  const issues = useAsyncData(() => fetchIssues(period), [period.from, period.to]);
  const canCreate = hasRole(user, PERMISSIONS.createIssue);

  const journal = (
    <Panel $delay={canCreate ? 80 : 0}>
      <PanelHeader>
        <PanelTitle>Журнал списань</PanelTitle>
      </PanelHeader>
      <Toolbar>
        <PeriodFilter period={period} onChange={setPeriod} />
      </Toolbar>
      {issues.error && (
        <StatusNotice notice={{ id: issues.error, tone: 'error', text: issues.error }} />
      )}
      <IssuesTable rows={issues.data} isLoading={issues.isLoading} />
    </Panel>
  );

  return (
    <>
      <PageHeader
        eyebrow="FR-02"
        title="Списання у виробництво"
        lead="Видача сировини зі складу з прив’язкою до виробничої партії. Списання більше за залишок заблоковане."
      />
      {canCreate ? (
        <Split>
          <Panel>
            <PanelHeader>
              <PanelTitle>Нове списання</PanelTitle>
            </PanelHeader>
            <IssueForm onCreated={issues.reload} />
          </Panel>
          {journal}
        </Split>
      ) : (
        journal
      )}
    </>
  );
}
