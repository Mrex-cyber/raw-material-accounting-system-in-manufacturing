export function getStockStatus({ balance, minStock, shortage }) {
  if (shortage > 0) {
    return { tone: 'danger', label: 'Дефіцит' };
  }
  if (minStock > 0 && balance < minStock * 1.2) {
    return { tone: 'warning', label: 'Біля мінімуму' };
  }
  return { tone: 'success', label: 'Норма' };
}

export function filterByQuery(items, query) {
  const needle = query.trim().toLowerCase();
  if (!items || !needle) {
    return items;
  }
  return items.filter((item) => `${item.code} ${item.name}`.toLowerCase().includes(needle));
}
