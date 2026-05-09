import { api } from './client';

export const getLessons = (tribe, level) =>
  api.get(`/api/lessons/${tribe}/${level}`).then((r) => r.data);
