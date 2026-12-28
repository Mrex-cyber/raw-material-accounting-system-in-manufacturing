import { parseDecimal } from '../../../shared/utils/format';

export const REFERENCE_TABS = [
  { id: 'materials', label: 'Матеріали' },
  { id: 'warehouses', label: 'Склади' },
];

export const EMPTY_MATERIAL = { code: '', name: '', unit: 'кг', minStock: '0', unitPrice: '0' };

export const toMaterialForm = (material) =>
  material
    ? {
        code: material.code,
        name: material.name,
        unit: material.unit,
        minStock: String(material.minStock),
        unitPrice: String(material.unitPrice),
      }
    : EMPTY_MATERIAL;

export const toMaterialPayload = (form) => ({
  ...form,
  minStock: parseDecimal(form.minStock),
  unitPrice: parseDecimal(form.unitPrice),
});

export const EMPTY_WAREHOUSE = { name: '', location: '' };

export const toWarehouseForm = (warehouse) =>
  warehouse ? { name: warehouse.name, location: warehouse.location } : EMPTY_WAREHOUSE;
