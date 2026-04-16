import { createContext, ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: () => boolean;
  handleLogin: (token: string) => void;
  handleUser: (user: any) => void;
  handleLogout: () => void;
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

  const handleLogout = (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  const value: AuthContextType = { isLoggedIn, handleLogin, handleUser, handleLogout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};



