import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { login as loginRequest } from '../api/mockApi.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'meridian.session';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Simulates rehydrating a session on app load (e.g. verifying a token).
    const timeoutId = setTimeout(() => setIsInitializing(false), 300);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (session) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [session]);

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      isAuthenticated: Boolean(session),
      isInitializing,
      login: async (credentials) => {
        const result = await loginRequest(credentials);
        setSession(result);
        return result;
      },
      logout: () => setSession(null)
    }),
    [session, isInitializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
