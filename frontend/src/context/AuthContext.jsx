import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('campusvoice_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('campusvoice_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('campusvoice_user', JSON.stringify(user));
    else localStorage.removeItem('campusvoice_user');
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem('campusvoice_token', token);
    else localStorage.removeItem('campusvoice_token');
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data.data.user);
    setToken(response.data.data.token);
    setLoading(false);
    return response.data;
  };

  const register = async (payload) => {
    setLoading(true);
    const response = await api.post('/auth/register', payload);
    setUser(response.data.data.user);
    setToken(response.data.data.token);
    setLoading(false);
    return response.data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
