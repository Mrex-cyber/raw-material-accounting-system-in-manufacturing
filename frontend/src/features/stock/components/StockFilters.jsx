import { startTransition } from 'react';
import { FormField } from '../../../shared/components/FormField';
import { Input, Select, Toolbar } from '../../../shared/styled-components';

export function StockFilters({ warehouses, warehouseId, onWarehouseChange, query, onQueryChange }) {
  return (
    <Toolbar>
      <FormField label="Склад">
        <Select
          value={warehouseId}
          onChange={(event) => startTransition(() => onWarehouseChange(event.target.value))}
        >
          <option value="">Усі склади</option>
          {(warehouses ?? []).map((warehouse) => (
            <option key={warehouse.id} value={warehouse.id}>
              {warehouse.name}
            </option>
          ))}
        </Select>
      </FormField>
      <FormField label="Пошук матеріалу">
        <Input
          type="search"
          placeholder="Код або назва"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </FormField>
    </Toolbar>
  );
}
