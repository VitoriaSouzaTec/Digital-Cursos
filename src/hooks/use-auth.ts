// src/hooks/use-auth.ts
import { useState, useEffect } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  userEmail: string | null;
  userRole: string | null;
}

export function useAuth(): AuthState {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    userEmail: null,
    userRole: null,
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    const user = localStorage.getItem('user');
    const userEmail = user ? JSON.parse(user).email : null;
    
    setAuthState({
      isAuthenticated: !!token,
      userEmail,
      userRole,
    });
  }, []);

  return authState;
}