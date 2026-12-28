import { useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { PeriodFilter } from '../../../shared/components/PeriodFilter';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Tabs } from '../../../shared/components/Tabs';
import { Button, Panel, Stack, Toolbar } from '../../../shared/styled-components';
import { defaultPeriod } from '../../../shared/utils/format';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { fetchReport } from '../apiService';
import { BatchesReport } from '../components/BatchesReport';
import { MovementsReport } from '../components/MovementsReport';
import { SummaryReport } from '../components/SummaryReport';
import { downloadReportCsv, REPORT_TABS } from '../utils';

const REPORT_VIEWS = {
  summary: SummaryReport,
  movements: MovementsReport,
  batches: BatchesReport,
};

export function ReportsPage() {
  const [type, setType] = useState('summary');
  const [period, setPeriod] = useState(defaultPeriod);
  const report = useAsyncData(() => fetchReport(type, period), [type, period.from, period.to]);
  const rows = report.data?.type === type ? report.data.rows : null;
  const ReportView = REPORT_VIEWS[type];

  return (
    <>
      <PageHeader
        eyebrow="FR-04"
        title="Звіти"
        lead="Рух сировини, витрати та дефіцит за вибраний період."
        actions={
          <Button
            type="button"
            $variant="ghost"
            disabled={!rows?.length}
            onClick={() => downloadReportCsv(type, period, rows)}
          >
            Експорт CSV
          </Button>
        }
      />
      <Panel>
        <Tabs label="Тип звіту" tabs={REPORT_TABS} activeId={type} onChange={setType} />
        <Toolbar>
          <PeriodFilter period={period} onChange={setPeriod} />
        </Toolbar>
        <Stack $gap={12}>
          {report.error && (
            <StatusNotice notice={{ id: report.error, tone: 'error', text: report.error }} />
          )}
          <ReportView rows={rows} isLoading={report.isLoading} />
        </Stack>
      </Panel>
    </>
  );
}
