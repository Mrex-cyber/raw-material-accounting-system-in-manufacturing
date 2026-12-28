import { http } from '../../../shared/apiService/httpClient';

export const fetchUsers = () => http.get('/users');

export const createUser = (payload) => http.post('/users', payload);

export const updateUser = (id, payload) => http.patch(`/users/${id}`, payload);
