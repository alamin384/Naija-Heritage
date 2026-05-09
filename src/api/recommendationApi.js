import { api } from './client';

export const fetchRecommendations = () =>
  api.get('/api/recommendations').then((r) => r.data);
