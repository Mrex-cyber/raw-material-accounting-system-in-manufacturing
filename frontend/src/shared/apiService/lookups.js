import { http } from './httpClient';

export const fetchMaterials = () => http.get('/materials');

export const fetchWarehouses = () => http.get('/warehouses');

export const fetchBatches = () => http.get('/batches');

export const fetchStock = (warehouseId) => http.get('/stock', { warehouseId });
