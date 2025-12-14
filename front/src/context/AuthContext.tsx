import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { setUnauthorizedHandler } from '../api/client';

type AuthContextType = {
  showLogin: boolean;
  message?: string;
  redirectUrl?: string;
  requireLogin: (opts?: { message?: string; redirectUrl?: string }) => void;
  close: () => void;
  goLogin: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [showLogin, setShowLogin] = useState(false);
  const [message, setMessage] = useState<string | undefined>();
  const [redirectUrl, setRedirectUrl] = useState<string | undefined>();

  const requireLogin = useCallback((opts?: { message?: string; redirectUrl?: string }) => {
    setMessage(opts?.message);
    setRedirectUrl(opts?.redirectUrl);
    setShowLogin(true);
  }, []);

  const close = useCallback(() => setShowLogin(false), []);

  const goLogin = useCallback(() => {
    const search = redirectUrl ? `?redirect=${encodeURIComponent(redirectUrl)}` : '';
    window.location.href = `/login${search}`;
  }, [redirectUrl]);

  // axios 401 핸들러 등록
  useEffect(() => {
    setUnauthorizedHandler(() => requireLogin({ message: '로그인이 필요합니다.' }));
  }, [requireLogin]);

  const value = useMemo(
    () => ({ showLogin, message, redirectUrl, requireLogin, close, goLogin }),
    [showLogin, message, redirectUrl, requireLogin, close, goLogin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('AuthContext not found');
  return ctx;
}
