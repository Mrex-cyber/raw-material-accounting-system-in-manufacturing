import { http } from '../../../shared/apiService/httpClient';

export async function fetchReport(type, period) {
  const data = await http.get(`/reports/${type}`, period);
  return { ...data, type };
}
