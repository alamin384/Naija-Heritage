import { api, setAccessToken } from './client';

export async function register({ name, email, password }) {
  const { data } = await api.post('/api/auth/register', { name, email, password });
  if (data.accessToken) setAccessToken(data.accessToken);
  return data;
}

export async function login({ email, password }) {
  const { data } = await api.post('/api/auth/login', { email, password });
  if (data.accessToken) setAccessToken(data.accessToken);
  return data;
}

export async function refreshSession() {
  const { data } = await api.post('/api/auth/refresh');
  if (data.accessToken) setAccessToken(data.accessToken);
  return data;
}

export async function logout() {
  await api.post('/api/auth/logout');
  setAccessToken(null);
}
