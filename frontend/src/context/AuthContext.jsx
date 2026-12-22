import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  loginRequest,
  registerRequest,
  fetchCurrentUser,
} from '../services/authApi';

const AuthContext = createContext(null);
const TOKEN_STORAGE_KEY = 'beokpay_access_token';

/**
 * Provides authenticated user state backed by BE.OKPAY FastAPI JWT endpoints.
 * Stores only the signed JWT access token in sessionStorage (never passwords or OTPs).
 */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(token));

  useEffect(() => {
    let active = true;

    async function hydrateUser() {
      if (!token) {
        setUser(null);
        setAuthLoading(false);
        return;
      }

      setAuthLoading(true);
      try {
        const profile = await fetchCurrentUser(token);
        if (active) {
          setUser(profile);
        }
      } catch {
        sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        if (active) {
          setToken('');
          setUser(null);
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    }

    hydrateUser();
    return () => {
      active = false;
    };
  }, [token]);

  const login = useCallback(async ({ identifier, password, role }) => {
    const response = await loginRequest({ identifier, password, role });
    sessionStorage.setItem(TOKEN_STORAGE_KEY, response.access_token);
    setToken(response.access_token);
    setUser(response.user);
    return response;
  }, []);

  const register = useCallback(async (payload) => {
    const response = await registerRequest(payload);
    sessionStorage.setItem(TOKEN_STORAGE_KEY, response.access_token);
    setToken(response.access_token);
    setUser(response.user);
    return response;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        authLoading,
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
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
