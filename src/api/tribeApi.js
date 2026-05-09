import { api } from './client';

export const fetchTribes = () => api.get('/api/tribes').then((r) => r.data);

export const fetchTribeById = (id) => api.get(`/api/tribes/${id}`).then((r) => r.data);
