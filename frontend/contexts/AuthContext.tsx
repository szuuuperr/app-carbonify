import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '@/lib/api';

const AUTH_TOKEN_KEY = '@carbonify_auth_token';
const AUTH_USER_KEY = '@carbonify_auth_user';
const REQUEST_TIMEOUT_MS = 5000;

type AuthUser = {
  id: number;
  name: string;
  email: string;
  avatar_url?: string;
  role?: string;
  business_name?: string;
  business_type?: string;
  location?: string;
};

interface AuthContextType {
  isLoggedIn: boolean;
  isLoading: boolean;
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    businessName?: string;
    businessType?: string;
    location?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  isLoading: true,
  user: null,
  login: async () => { },
  register: async () => { },
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const fetchWithTimeout = async (url: string, options?: RequestInit) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        return await fetch(url, { ...options, signal: controller.signal });
      } finally {
        clearTimeout(timeout);
      }
    };

    const bootstrap = async () => {
      let savedUser: string | null = null;
      let token: string | null = null;
      
      try {
        const [tok, usr] = await Promise.all([
          AsyncStorage.getItem(AUTH_TOKEN_KEY),
          AsyncStorage.getItem(AUTH_USER_KEY)
        ]);
        token = tok;
        savedUser = usr;
      } catch {
        // Ignore storage errors
      }

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          setIsLoggedIn(true);
        } catch {
          // Invalid stored data
        }
      }

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, AUTH_USER_KEY]);
          setIsLoggedIn(false);
          setUser(null);
          return;
        }

        const me = await res.json();
        setUser(me);
        setIsLoggedIn(true);
        await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(me));
      } catch {
        // Keep cached user on network failure
      } finally {
        setIsLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || 'Login gagal');
      }

      await AsyncStorage.setItem(AUTH_TOKEN_KEY, data.accessToken);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
      setUser(data.user);
      setIsLoggedIn(true);
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error(
          `Tidak bisa terhubung ke server (${API_BASE_URL}). Pastikan backend aktif dan API URL benar.`
        );
      }
      throw error;
    }
  };

  const register = async (payload: {
    name: string;
    email: string;
    password: string;
    businessName?: string;
    businessType?: string;
    location?: string;
  }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || 'Registrasi gagal');
      }

      await AsyncStorage.setItem(AUTH_TOKEN_KEY, data.accessToken);
      await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(data.user));
      setUser(data.user);
      setIsLoggedIn(true);
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error(
          `Tidak bisa terhubung ke server (${API_BASE_URL}). Pastikan backend aktif dan API URL benar.`
        );
      }
      throw error;
    }
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([AUTH_TOKEN_KEY, AUTH_USER_KEY]);
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, isLoading, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
