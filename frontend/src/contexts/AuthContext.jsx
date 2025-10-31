import React, { createContext, useContext, useEffect, useState } from 'react';

// Set API_BASE from environment variable or fallback
const API_BASE =
  (import.meta && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  'http://127.0.0.1:8000';

const apiUrl = (path = '') => {
  // If it's already an absolute URL, return as-is
  if (typeof path === 'string' && /^(https?:)?\/\//i.test(path)) return path;
  const base = API_BASE.replace(/\/$/, '');
  if (!path) return base || '/';
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setUser(null);
      localStorage.removeItem('user');
    }
  }, [token]);

  const saveToken = (t) => {
    if (t) {
      localStorage.setItem('token', t);
      setToken(t);
    } else {
      localStorage.removeItem('token');
      setToken(null);
    }
  };

  const saveUser = (u) => {
    if (u) {
      localStorage.setItem('user', JSON.stringify(u));
      setUser(u);
    } else {
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/auth/login/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.detail || data?.message || 'Login failed');

      // Try to extract token from several common response shapes
      const maybeToken =
        data?.token ||
        data?.access_token ||
        data?.accessToken ||
        data?.access ||
        data?.jwt ||
        data?.data?.token ||
        data?.data?.access_token ||
        data?.data?.access ||
        null;

      if (maybeToken) {
        saveToken(maybeToken);
      }

      // Save user if present
      const maybeUser = data?.user || data?.data?.user || null;
      if (maybeUser) saveUser(maybeUser);

      setLoading(false);
      return { success: true, data, token: maybeToken };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message || 'Login error' };
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/auth/register/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Registration failed');

      setLoading(false);
      return { success: true, data };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.message || 'Registration error' };
    }
  };

  const logout = () => {
    saveToken(null);
    saveUser(null);
  };

  const authFetch = (url, options = {}) => {
    const headers = options.headers ? { ...options.headers } : {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const resolved = typeof url === 'string' && /^(https?:)?\/\//i.test(url) ? url : apiUrl(url);
    return fetch(resolved, { ...options, headers });
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, signup, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
