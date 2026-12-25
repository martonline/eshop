import { createContext, useEffect, useState, type ReactNode } from "react";
import { api } from "../api";
import type { User } from "../types";

type Auth = {
  user: User | null | undefined;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>();

  useEffect(() => {
    api.me().then(setUser).catch(() => setUser(null));
  }, []);

  async function login(email: string, password: string) {
    await api.login(email, password);
    setUser(await api.me());
  }

  async function logout() {
    await api.logout();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
