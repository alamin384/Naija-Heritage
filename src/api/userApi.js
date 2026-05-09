import { api } from './client';

export const getProfile = () => api.get('/api/user/profile').then((r) => r.data);

export const updateProfile = (body) =>
  api.put('/api/user/profile', body).then((r) => r.data);

export const saveOnboarding = (body) =>
  api.post('/api/user/onboarding', body).then((r) => r.data);

export const changePassword = (currentPassword, newPassword) =>
  api.put('/api/user/password', { currentPassword, newPassword }).then((r) => r.data);

export const streakCheckIn = () => api.post('/api/user/streak-checkin').then((r) => r.data);
