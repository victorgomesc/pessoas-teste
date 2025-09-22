"use client";
import { createContext, useState, ReactNode } from "react";
import api from "../services/api";

interface User {
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  async function login(username: string, password: string) {
    const response = await api.post("/users/login", { username, password });
    setToken(response.data.token);
    localStorage.setItem("token", response.data.token);

    // decodificar user do token futuramente
    setUser({ username, email: "" });
  }

  async function register(username: string, email: string, password: string) {
    await api.post("/users/register", { username, email, password });
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
