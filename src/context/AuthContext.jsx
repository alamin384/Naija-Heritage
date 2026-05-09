import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { setAccessToken, getAccessToken } from '../api/client';
import * as authApi from '../api/authApi';
import { getProfile } from '../api/userApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  const refreshUser = useCallback(async () => {
    const data = await getProfile();
    setUser(data.user);
    return data.user;
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await authApi.refreshSession();
        setUser(data.user);
      } catch {
        setAccessToken(null);
        setUser(null);
      } finally {
        setBootstrapping(false);
      }
    })();
  }, []);

  const register = useCallback(async (payload) => {
    const data = await authApi.register(payload);
    setUser(data.user);
    return data;
  }, []);

  const login = useCallback(async (payload) => {
    const data = await authApi.login(payload);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  const updateLocalUser = useCallback((partial) => {
    setUser((u) => (u ? { ...u, ...partial } : u));
  }, []);

  const value = useMemo(
    () => ({
      bootstrapping,
      user,
      token: getAccessToken(),
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
      refreshUser,
      updateLocalUser,
    }),
    [bootstrapping, login, logout, refreshUser, register, updateLocalUser, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
