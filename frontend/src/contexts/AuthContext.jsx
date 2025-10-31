import { createContext, useContext, useEffect, useState } from 'react';

// Set API_BASE from environment variable or fallback
const API_BASE =
  (import.meta && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  'http://127.0.0.1:8000';
console.log('API_BASE is set to:', API_BASE);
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
      const url = apiUrl('/auth/login/');
      const tryRequest = async (payload) => {
        const options = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        };
        console.debug('[Auth] login request to:', url);
        // Mask password in logs
        console.debug('[Auth] login payload keys:', Object.keys(payload));
        try {
          const res = await fetch(url, options);
          let data = null;
          try {
            data = await res.json();
          } catch (parseErr) {
            console.error('[Auth] failed to parse JSON response', parseErr);
          }
          console.debug('[Auth] login response status:', res.status);
          console.debug('[Auth] login response body:', data);
          return { res, data };
        } catch (err) {
          console.error('[Auth] network/login fetch error:', err);
          throw err;
        }
      };

      // Try several common payload shapes in order when 400 occurs
      const payloads = [
        { username, password },
        { email: username, password },
        { identifier: username, password },
      ];

      let finalRes = null;
      let finalData = null;
      for (const p of payloads) {
        const { res, data } = await tryRequest(p);
        finalRes = res;
        finalData = data;
        if (res.ok) break;
        // If server returned non-400 (e.g., 401), stop attempting fallbacks
        if (res.status && res.status !== 400) break;
      }

      const res = finalRes;
      const data = finalData;

      if (!res) throw new Error('No response from login endpoint');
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

      let fetchedProfile = null;
      if (maybeToken) {
        saveToken(maybeToken);

        // Try to fetch the real user profile using the obtained token.
        // Try several common endpoints until one succeeds.
        const profileEndpoints = ['/auth/me/', '/users/me/', '/auth/user/', '/profile/'];
        for (const ep of profileEndpoints) {
          try {
            const profileUrl = apiUrl(ep);
            const profileRes = await fetch(profileUrl, {
              method: 'GET',
              headers: { Authorization: `Bearer ${maybeToken}`, 'Content-Type': 'application/json' },
            });
            if (!profileRes.ok) {
              console.debug('[Auth] profile fetch failed for', ep, 'status', profileRes.status);
              continue;
            }
            const profileJson = await profileRes.json();
            const realUser = profileJson?.user || profileJson?.data?.user || profileJson || null;
            if (realUser) {
              fetchedProfile = realUser;
              console.debug('[Auth] fetched profile from', ep, fetchedProfile);
              break;
            }
          } catch (err) {
            console.debug('[Auth] profile fetch error for', ep, err);
          }
        }
      }

      // Save user if present either from login response or fetched profile
      const maybeUser = data?.user || data?.data?.user || null;
      if (maybeUser) {
        saveUser(maybeUser);
      } else if (fetchedProfile) {
        saveUser(fetchedProfile);
      } else if (maybeToken) {
        // Create a minimal fallback user so UI updates immediately
        const fallbackUser = { username };
        saveUser(fallbackUser);
      }

      setLoading(false);
      return { success: true, data, token: maybeToken };
    } catch (err) {
      console.error('[Auth] login error:', err);
      setLoading(false);
      return { success: false, message: err.message || 'Login error' };
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const url = apiUrl('/auth/register/');
      console.debug('[Auth] signup request to:', url);
      console.debug('[Auth] signup payload keys:', Object.keys(payload));
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      let data = null;
      try {
        data = await res.json();
      } catch (parseErr) {
        console.error('[Auth] signup parse error', parseErr);
      }
      console.debug('[Auth] signup response status:', res.status);
      console.debug('[Auth] signup response body:', data);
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
