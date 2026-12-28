import { http } from '../../../shared/apiService/httpClient';

export { fetchMaterials, fetchStock } from '../../../shared/apiService/lookups';

export const fetchPurchaseRequests = () => http.get('/purchase-requests');

export const createPurchaseRequest = (payload) => http.post('/purchase-requests', payload);

export const updatePurchaseRequestStatus = (id, status) =>
  http.patch(`/purchase-requests/${id}/status`, { status });
