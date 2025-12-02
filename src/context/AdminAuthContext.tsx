import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface AdminAuthContextValue {
  isAuthenticated: boolean;
  login: (passcode: string) => boolean;
  logout: () => void;
}

const STORAGE_KEY = "sigasira-admin-auth";
const ACCESS_CODE = import.meta.env.VITE_ADMIN_PASSCODE?.toLowerCase?.();

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isAuthenticated) {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [isAuthenticated]);

  const login = (passcode: string) => {
    if (!ACCESS_CODE) return false;
    const success = passcode.trim().toLowerCase() === ACCESS_CODE;
    if (success) {
      setIsAuthenticated(true);
    }
    return success;
  };

  const logout = () => setIsAuthenticated(false);

  const value = useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
}
