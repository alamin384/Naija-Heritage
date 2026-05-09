import { api } from './client';

export const getProgress = () => api.get('/api/progress').then((r) => r.data);

export const completeLesson = (body) =>
  api.post('/api/progress/complete', body).then((r) => r.data);

export const submitQuizScore = (body) =>
  api.post('/api/progress/quiz', body).then((r) => r.data);

export const signalSkipLesson = () => api.post('/api/progress/skip').then((r) => r.data);
