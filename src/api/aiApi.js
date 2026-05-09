import { api } from './client';

export const askHeritage = (message) =>
  api.post('/api/ai/ask', { message }).then((r) => r.data);

export const generateLessonWords = (body) =>
  api.post('/api/ai/generate-words', body).then((r) => r.data);
