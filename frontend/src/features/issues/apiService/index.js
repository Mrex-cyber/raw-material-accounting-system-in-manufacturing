import { http } from '../../../shared/apiService/httpClient';

export {
  fetchBatches,
  fetchMaterials,
  fetchStock,
  fetchWarehouses,
} from '../../../shared/apiService/lookups';

export const fetchIssues = (period) => http.get('/issues', period);

export const createIssue = (payload) => http.post('/issues', payload);
