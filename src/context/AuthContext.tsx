import { createContext, ReactNode } from "react";
import { UserModel } from "../models/userModel";

interface AuthContextType {
  isLoggedIn: () => boolean;
  handleLogin: (token: string) => void;
  handleUser: (user: any) => void;
  handleLogout: () => void;
  getUser: () => UserModel;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const isLoggedIn = (): boolean => {
    return !!localStorage.getItem("token");
  };

  const handleLogin = (token: string): void => {
    localStorage.setItem("token", token);
  };

  const handleUser = (user: any): void => {
    localStorage.setItem("user", JSON.stringify(user));
  }

  const getUser = (): UserModel => {
    return JSON.parse(localStorage.getItem("user") || '{}');
  };

  const handleLogout = (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  const value: AuthContextType = { isLoggedIn, handleLogin, handleUser, handleLogout, getUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};



