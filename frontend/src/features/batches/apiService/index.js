import { http } from '../../../shared/apiService/httpClient';

export { fetchBatches } from '../../../shared/apiService/lookups';

export const createBatch = (payload) => http.post('/batches', payload);

export const updateBatchStatus = (id, status) => http.patch(`/batches/${id}/status`, { status });
