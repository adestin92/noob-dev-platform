"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

type AuthContextType = {
  token: string | null | undefined;
  isInitialized: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // token === undefined -> not initialized yet
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const router = useRouter();

  // Load token on startup. Keep `token` as undefined until we've checked storage.
  useEffect(() => {
    const stored = localStorage.getItem("access_token");
    setToken(stored ?? null);
  }, []);

  // Save token to localStorage
  const login = (newToken: string) => {
    localStorage.setItem("access_token", newToken);
    setToken(newToken);
    // After login, navigate to the dashboard
    router.push("/dashboard");
  };

  // Removes token and navigate back to login
  const logout = () => {
    localStorage.removeItem("access_token");
    setToken(null);
    router.push("/login");
  };

  const isInitialized = token !== undefined;

  return (
    <AuthContext.Provider value={{ token, isInitialized, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside an AuthProvider");
  return ctx;
};
