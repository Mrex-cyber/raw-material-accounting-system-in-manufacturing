import { DataTable } from '../../../shared/components/DataTable';
import { Badge, CellStack, Muted, Strong } from '../../../shared/styled-components';
import { formatMoney, formatNumber } from '../../../shared/utils/format';
import { TotalsBar, TotalsItem, TotalsLabel, TotalsValue } from '../styled-components';
import { getSummaryTotals } from '../utils';

const quantity = (key, title) => ({
  key,
  title,
  align: 'right',
  mono: true,
  render: (row) => formatNumber(row[key]),
});

const columns = [
  {
    key: 'name',
    title: 'Матеріал',
    render: (row) => (
      <CellStack>
        <Strong>{row.name}</Strong>
        <Muted>
          {row.code} · {row.unit}
        </Muted>
      </CellStack>
    ),
  },
  quantity('received', 'Надійшло'),
  quantity('issued', 'Списано'),
  quantity('balance', 'Залишок'),
  {
    key: 'shortage',
    title: 'Дефіцит',
    align: 'right',
    render: (row) =>
      row.shortage > 0 ? (
        <Badge $tone="danger">{formatNumber(row.shortage)}</Badge>
      ) : (
        <Muted>—</Muted>
      ),
  },
  {
    key: 'issuedValue',
    title: 'Списано, грн',
    align: 'right',
    mono: true,
    render: (row) => formatMoney(row.issuedValue),
  },
  {
    key: 'balanceValue',
    title: 'Залишок, грн',
    align: 'right',
    mono: true,
    render: (row) => formatMoney(row.balanceValue),
  },
];

export function SummaryReport({ rows, isLoading }) {
  const totals = rows ? getSummaryTotals(rows) : null;

  return (
    <>
      <DataTable
        columns={columns}
        rows={rows}
        isLoading={isLoading}
        getRowTone={(row) => (row.shortage > 0 ? 'danger' : undefined)}
        emptyText="Матеріалів у довіднику немає"
      />
      {totals && (
        <TotalsBar>
          <TotalsItem>
            <TotalsLabel>Вартість списаного за період</TotalsLabel>
            <TotalsValue>{formatMoney(totals.issuedValue)}</TotalsValue>
          </TotalsItem>
          <TotalsItem>
            <TotalsLabel>Вартість поточних залишків</TotalsLabel>
            <TotalsValue>{formatMoney(totals.balanceValue)}</TotalsValue>
          </TotalsItem>
          <TotalsItem>
            <TotalsLabel>Позицій у дефіциті</TotalsLabel>
            <TotalsValue $tone={totals.shortageCount > 0 ? 'danger' : undefined}>
              {totals.shortageCount}
            </TotalsValue>
          </TotalsItem>
        </TotalsBar>
      )}
    </>
  );
}
