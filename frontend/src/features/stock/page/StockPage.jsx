import { useDeferredValue, useState } from 'react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusNotice } from '../../../shared/components/StatusNotice';
import { Panel, PanelHeader, PanelTitle, Stack } from '../../../shared/styled-components';
import { useAsyncData } from '../../../shared/utils/useAsyncData';
import { fetchStock, fetchWarehouses } from '../apiService';
import { MaterialTotalsTable } from '../components/MaterialTotalsTable';
import { ShortageAlert } from '../components/ShortageAlert';
import { StockByWarehouseTable } from '../components/StockByWarehouseTable';
import { StockFilters } from '../components/StockFilters';
import { TablesGrid } from '../styled-components';
import { filterByQuery } from '../utils';

export function StockPage() {
  const [warehouseId, setWarehouseId] = useState('');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const stock = useAsyncData(() => fetchStock(warehouseId), [warehouseId]);
  const warehouses = useAsyncData(fetchWarehouses);

  const shortages = stock.data?.totals.filter((item) => item.shortage > 0);
  const error = stock.error || warehouses.error;

  return (
    <>
      <PageHeader
        eyebrow="FR-03"
        title="Залишки сировини"
        lead="Актуальні залишки в розрізі складів і матеріалів, розраховані з журналу руху."
      />
      <Stack>
        {error && <StatusNotice notice={{ id: error, tone: 'error', text: error }} />}
        <ShortageAlert items={shortages} />
        <StockFilters
          warehouses={warehouses.data}
          warehouseId={warehouseId}
          onWarehouseChange={setWarehouseId}
          query={query}
          onQueryChange={setQuery}
        />
        <TablesGrid>
          <Panel $delay={60}>
            <PanelHeader>
              <PanelTitle>По підприємству</PanelTitle>
            </PanelHeader>
            <MaterialTotalsTable
              rows={filterByQuery(stock.data?.totals, deferredQuery)}
              isLoading={stock.isLoading}
            />
          </Panel>
          <Panel $delay={120}>
            <PanelHeader>
              <PanelTitle>По складах</PanelTitle>
            </PanelHeader>
            <StockByWarehouseTable
              rows={filterByQuery(stock.data?.rows, deferredQuery)}
              isLoading={stock.isLoading}
            />
          </Panel>
        </TablesGrid>
      </Stack>
    </>
  );
}
