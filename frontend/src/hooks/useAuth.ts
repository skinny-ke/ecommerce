// frontend/src/hooks/useAuth.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AuthTokens } from '@/types/auth.types';
import { refreshToken as refreshApiToken } from '@/lib/api';
import { UserRole } from '@prisma/client';

interface AuthState {
  isAuthenticated: boolean;
  userRole: UserRole | null;
  isLoading: boolean;
  accessToken: string | null;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    userRole: null,
    isLoading: true,
    accessToken: null,
  });
  const router = useRouter();

  const loadAuthData = useCallback(() => {
    const token = localStorage.getItem('accessToken');
    const role = localStorage.getItem('userRole') as UserRole | null;
    setAuthState({
      isAuthenticated: !!token,
      userRole: role,
      isLoading: false,
      accessToken: token,
    });
  }, []);

  useEffect(() => {
    loadAuthData();
  }, [loadAuthData]);

  const login = useCallback((tokens: AuthTokens, role: UserRole) => {
    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('refreshToken', tokens.refreshToken);
    localStorage.setItem('userRole', role);
    setAuthState({
      isAuthenticated: true,
      userRole: role,
      isLoading: false,
      accessToken: tokens.accessToken,
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userRole');
    setAuthState({
      isAuthenticated: false,
      userRole: null,
      isLoading: false,
      accessToken: null,
    });
    router.push('/login');
  }, [router]);

  const refreshAccessToken = useCallback(async (): Promise<string | null> => {
    const currentRefreshToken = localStorage.getItem('refreshToken');
    if (!currentRefreshToken) {
      logout();
      return null;
    }

    try {
      const response = await refreshApiToken(currentRefreshToken);
      if (response.success && response.data) {
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken); // Rotate refresh token
        setAuthState((prev) => ({ ...prev, accessToken: response.data!.accessToken }));
        return response.data.accessToken;
      } else {
        logout(); // Refresh token invalid/expired, force logout
        return null;
      }
    } catch (error) {
      console.error('Failed to refresh token:', error);
      logout();
      return null;
    }
  }, [logout]);

  return { ...authState, login, logout, refreshAccessToken, loadAuthData };
};
