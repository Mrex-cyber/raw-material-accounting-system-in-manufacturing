import { http } from '../../../shared/apiService/httpClient';

export { fetchMaterials, fetchWarehouses } from '../../../shared/apiService/lookups';

export const fetchReceipts = (period) => http.get('/receipts', period);

export const createReceipt = (payload) => http.post('/receipts', payload);
