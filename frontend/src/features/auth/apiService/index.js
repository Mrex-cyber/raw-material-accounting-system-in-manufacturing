import { http } from '../../../shared/apiService/httpClient';

export const login = (credentials) => http.post('/auth/login', credentials);

export const fetchCurrentUser = () => http.get('/auth/me');
