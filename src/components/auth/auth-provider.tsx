"use client";

import * as React from "react";
import {
  ApiClientError,
  getCurrentAdminRequest,
  loginAdminRequest,
  type AdminUser,
} from "@/lib/api";
import { useToast } from "@/components/ui/toast-provider";

const TOKEN_STORAGE_KEY = "atelier_admin_token";

interface AuthContextValue {
  admin: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: (options?: { silent?: boolean }) => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

function isTokenExpired(token: string): boolean {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64)) as { exp?: number };
    if (typeof payload.exp !== "number") return false;
    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [admin, setAdmin] = React.useState<AdminUser | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const clearSession = React.useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setToken(null);
    setAdmin(null);
  }, []);

  React.useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      let storedToken: string | null = null;
      try {
        storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      } catch {
        storedToken = null;
      }

      if (!storedToken) {
        if (active) setIsLoading(false);
        return;
      }

      if (isTokenExpired(storedToken)) {
        clearSession();
        if (active) {
          setIsLoading(false);
          showToast({
            variant: "error",
            title: "Session expired",
            description: "Your authentication token has expired. Please sign in again.",
          });
        }
        return;
      }

      try {
        const response = await getCurrentAdminRequest(storedToken);
        if (active) {
          setToken(storedToken);
          setAdmin(response.admin);
        }
      } catch (error) {
        if (active) {
          if (error instanceof ApiClientError && error.status === 401) {
            clearSession();
            showToast({
              variant: "error",
              title: "Session expired",
              description: error.message,
            });
          } else {
            // Keep token if server is temporarily unreachable, or clear on invalid session
            clearSession();
          }
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      active = false;
    };
  }, [clearSession, showToast]);

  const login = React.useCallback(
    async (email: string, password: string): Promise<boolean> => {
      try {
        const response = await loginAdminRequest(email, password);
        try {
          localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
        } catch {
          // Ignore storage quota errors
        }
        setToken(response.token);
        setAdmin(response.admin);
        showToast({
          variant: "success",
          title: "Signed in",
          description: `Welcome back, ${response.admin.name}.`,
        });
        return true;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to sign in. Please try again.";
        showToast({
          variant: "error",
          title: "Authentication failed",
          description: message,
        });
        return false;
      }
    },
    [showToast]
  );

  const logout = React.useCallback(
    (options?: { silent?: boolean }) => {
      clearSession();
      if (!options?.silent) {
        showToast({
          variant: "info",
          title: "Signed out",
          description: "Your admin session has been closed.",
        });
      }
    },
    [clearSession, showToast]
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      admin,
      token,
      isAuthenticated: Boolean(token && admin),
      isLoading,
      login,
      logout,
    }),
    [admin, token, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
