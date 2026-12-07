import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('autoconsult_token');
    if (!token) {
      setUser(null);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    try {
      const data = await apiFetch('/auth/me');
      setUser(data.user);
      const notifData = await apiFetch('/notifications');
      setUnreadCount(notifData.unreadCount || 0);
    } catch {
      localStorage.removeItem('autoconsult_token');
      setUser(null);
      setUnreadCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (email, password, role) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
    localStorage.setItem('autoconsult_token', data.token);
    setUser(data.user);
    const notifData = await apiFetch('/notifications').catch(() => ({ unreadCount: 0 }));
    setUnreadCount(notifData.unreadCount || 0);
    return data.user;
  };

  const register = async (payload) => {
    const data = await apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    localStorage.setItem('autoconsult_token', data.token);
    setUser(data.user);
    setUnreadCount(0);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('autoconsult_token');
    setUser(null);
    setUnreadCount(0);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        unreadCount,
        setUnreadCount,
        refreshUser,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
