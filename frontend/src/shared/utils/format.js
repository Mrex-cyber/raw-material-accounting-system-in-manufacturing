const numberFormatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 3 });

const moneyFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export const formatNumber = (value) => numberFormatter.format(value ?? 0);

export const formatQuantity = (value, unit) => `${formatNumber(value)} ${unit ?? ''}`.trim();

export const formatMoney = (value) => moneyFormatter.format(value ?? 0);

export function formatDate(isoDate) {
  if (!isoDate) {
    return '—';
  }
  const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number);
  return dateFormatter.format(new Date(year, month - 1, day));
}

export function toIsoDate(date) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export const todayIso = () => toIsoDate(new Date());

export function daysAgoIso(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return toIsoDate(date);
}

export const defaultPeriod = () => ({ from: daysAgoIso(30), to: todayIso() });

export const parseDecimal = (value) => Number(String(value).replace(',', '.'));
