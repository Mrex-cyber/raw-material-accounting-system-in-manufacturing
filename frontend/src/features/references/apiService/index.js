import { http } from '../../../shared/apiService/httpClient';

export { fetchMaterials, fetchWarehouses } from '../../../shared/apiService/lookups';

export const createMaterial = (payload) => http.post('/materials', payload);

export const updateMaterial = (id, payload) => http.put(`/materials/${id}`, payload);

export const deleteMaterial = (id) => http.delete(`/materials/${id}`);

export const createWarehouse = (payload) => http.post('/warehouses', payload);

export const updateWarehouse = (id, payload) => http.put(`/warehouses/${id}`, payload);

export const deleteWarehouse = (id) => http.delete(`/warehouses/${id}`);
